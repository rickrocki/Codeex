// Metro 1833 · ChannelManagementScreen
module.exports = function(H) {
  // F1834
  function make1834(env) {
    return H.capture(function module1833(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[14] = make12706(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.CHANNEL_LIST_FAILED_KEY = void 0;
      exports.CHANNEL_NO_HANDLE_KEY = void 0;
      exports.default = make12705(scope);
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
      const value24 = dependencies[10];
      const imported16 = metroRequire(value24);
      scope[10] = imported16;
      exports.CHANNEL_LIST_FAILED_KEY = "models.channel.listFailed";
      scope[11] = "models.channel.listFailed";
      exports.CHANNEL_NO_HANDLE_KEY = "models.channel.noHandle";
      scope[12] = "models.channel.noHandle";
      const value25 = [];
      const value26 = {id: "openai-completions", label: "Chat Completions"};
      value25[0] = value26;
      const value27 = {id: "openai-responses", label: "Responses"};
      value25[1] = value27;
      const value28 = {id: "anthropic-messages", label: "Anthropic"};
      value25[2] = value28;
      const value29 = {id: "google-generative-ai", label: "Gemini"};
      value25[3] = value29;
      scope[13] = value25;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value30 = {flex: null, container: null, card: null, separator: null, sectionHead: null, groupTitle: null, deviceLine: null, row: null, rowCopy: null, rowActions: null, rowTitle: null, rowSummary: null, rowSummaryDisabled: null, emptyText: null, noticeText: null, errorText: null, loading: null, fieldLabel: null, chips: null, chip: null, chipText: null, discoverButton: null, check: null, manualRow: null, manualInput: null, actions: null, action: null};
      const value31 = {flex: 1};
      value30.flex = value31;
      const value32 = {flexGrow: 1, padding: 16, paddingBottom: 32};
      value30.container = value32;
      const value33 = {width: "100%", borderRadius: 16, borderCurve: "continuous", paddingHorizontal: 16, paddingVertical: 4, marginBottom: 18, overflow: "hidden"};
      value30.card = value33;
      const value34 = {height: null, marginLeft: 16};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value34.height = get_hairlineWidth;
      value30.separator = value34;
      const value35 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 8};
      value30.sectionHead = value35;
      const value36 = {fontSize: 13, fontWeight: "600", marginTop: 4, marginBottom: 8, paddingHorizontal: 2};
      value30.groupTitle = value36;
      const value37 = {fontSize: 12, marginBottom: 12, paddingHorizontal: 2};
      value30.deviceLine = value37;
      const value38 = {minHeight: 60, flexDirection: "row", alignItems: "center", gap: 10};
      value30.row = value38;
      const value39 = {flex: 1, minWidth: 0};
      value30.rowCopy = value39;
      const value40 = {flexDirection: "row", alignItems: "center", gap: 6};
      value30.rowActions = value40;
      const value41 = {fontSize: 15, fontWeight: "600"};
      value30.rowTitle = value41;
      const value42 = {marginTop: 3, fontSize: 12};
      value30.rowSummary = value42;
      const value43 = {marginTop: 3, fontSize: 12, opacity: 0.75};
      value30.rowSummaryDisabled = value43;
      const value44 = {fontSize: 13, lineHeight: 19, paddingVertical: 12};
      value30.emptyText = value44;
      const value45 = {marginTop: 10, marginBottom: 8, paddingHorizontal: 2, fontSize: 12, lineHeight: 18};
      value30.noticeText = value45;
      const value46 = {marginTop: 12, fontSize: 13, lineHeight: 19};
      value30.errorText = value46;
      const value47 = {alignItems: "center", justifyContent: "center", paddingVertical: 18};
      value30.loading = value47;
      const value48 = {fontSize: 13, marginTop: 16, marginBottom: 8};
      value30.fieldLabel = value48;
      const value49 = {flexDirection: "row", gap: 8, flexWrap: "wrap"};
      value30.chips = value49;
      const value50 = {paddingHorizontal: 14, paddingVertical: 9, borderRadius: 10};
      value30.chip = value50;
      const value51 = {fontSize: 13, fontWeight: "600"};
      value30.chipText = value51;
      const value52 = {marginTop: 14, alignSelf: "flex-start"};
      value30.discoverButton = value52;
      const value53 = {width: 22, height: 22, borderRadius: 11, borderWidth: 1.5, alignItems: "center", justifyContent: "center"};
      value30.check = value53;
      const value54 = {flexDirection: "row", alignItems: "center", gap: 10, borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 12, paddingVertical: 8, marginTop: 14};
      value30.manualRow = value54;
      const value55 = {flex: 1, fontSize: 14, paddingVertical: 6};
      value30.manualInput = value55;
      const value56 = {flexDirection: "row", gap: 10, marginTop: 22};
      value30.actions = value56;
      const value57 = {flex: 1};
      value30.action = value57;
      const value58 = Reflect.apply(get_create, get_StyleSheet, [value30]);
      scope[15] = value58;
      return void 0;
    }, env);
  }

  // F12705 · ChannelManagementScreen
  function make12705(env) {
    return H.capture(function ChannelManagementScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r17 = env;
            r21 = H.scope(env);
            r5 = arg1;
            r33 = r5.device;
            r22 = r5.api;
            r21[0] = r22;
            r15 = r5.onBack;
            r21[1] = r15;
            r1 = void 0;
            r21[2] = r1;
            r21[3] = r1;
            r21[4] = r1;
            r21[5] = r1;
            r21[6] = r1;
            r21[7] = r1;
            r21[8] = r1;
            r21[9] = r1;
            r21[10] = r1;
            r21[11] = r1;
            r21[12] = r1;
            r21[13] = r1;
            r21[14] = r1;
            r21[15] = r1;
            r5 = make23927(r21);
            r21[16] = r5;
            r5 = make23928(r21);
            r21[17] = r5;
            r11 = r17[0];
            r10 = r17[1];
            r5 = r10[11];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r16 = r5.colors;
            r21[2] = r16;
            r5 = r10[12];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.useT;
            r24 = Reflect.apply(r5, r1, []);
            r21[3] = r24;
            r5 = r10[13];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.useDialog;
            r5 = Reflect.apply(r5, r1, []);
            r5 = r5.confirm;
            r21[4] = r5;
            r5 = r17[3];
            r7 = r5.useState;
            r6 = "list";
            r7 = Reflect.apply(r7, r1, [r6]);
            r8 = r7;
            r6 = H.begin(r8);
            r7 = r8;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r9 = r6;
            r3 = r9 === r1;
            r14 = void 0;
            if (r3) { block = 242; continue; }
            r14 = r7;
          case 242:
            r21[5] = r14;
            r7 = void 0;
            if (r3) { block = 276; continue; }
            step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
            r9 = r6;
            r2 = r9 === r1;
            r7 = void 0;
            r3 = r2;
            if (r2) { block = 276; continue; }
            r7 = r8;
            r3 = r2;
          case 276:
            r21[6] = r7;
            if (r3) { block = 286; continue; }
            H.close(r6, false);
          case 286:
            r6 = r5.useState;
            r3 = null;
            r7 = Reflect.apply(r6, r1, [r3]);
            r8 = r7;
            r6 = H.begin(r8);
            r7 = r8;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r9 = r6;
            r2 = r9 === r1;
            r20 = void 0;
            if (r2) { block = 326; continue; }
            r20 = r7;
          case 326:
            r7 = void 0;
            if (r2) { block = 356; continue; }
            step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
            r9 = r6;
            r4 = r9 === r1;
            r7 = void 0;
            r2 = r4;
            if (r4) { block = 356; continue; }
            r7 = r8;
            r2 = r4;
          case 356:
            r21[7] = r7;
            if (r2) { block = 366; continue; }
            H.close(r6, false);
          case 366:
            r7 = r5.useState;
            r6 = {status: "idle"};
            r7 = Reflect.apply(r7, r1, [r6]);
            r8 = r7;
            r6 = H.begin(r8);
            r7 = r8;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r9 = r6;
            r2 = r9 === r1;
            r27 = void 0;
            if (r2) { block = 414; continue; }
            r27 = r7;
          case 414:
            r21[8] = r27;
            r7 = void 0;
            if (r2) { block = 448; continue; }
            step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
            r9 = r6;
            r4 = r9 === r1;
            r7 = void 0;
            r2 = r4;
            if (r4) { block = 448; continue; }
            r7 = r8;
            r2 = r4;
          case 448:
            r21[9] = r7;
            if (r2) { block = 458; continue; }
            H.close(r6, false);
          case 458:
            r6 = r5.useState;
            r7 = "";
            r8 = Reflect.apply(r6, r1, [r7]);
            r9 = r8;
            r6 = H.begin(r9);
            r8 = r9;
            step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
            r8 = r6;
            r2 = r8 === r1;
            r8 = void 0;
            if (r2) { block = 500; continue; }
            r8 = r12;
          case 500:
            r21[10] = r8;
            r8 = void 0;
            if (r2) { block = 534; continue; }
            step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
            r12 = r6;
            r4 = r12 === r1;
            r8 = void 0;
            r2 = r4;
            if (r4) { block = 534; continue; }
            r8 = r9;
            r2 = r4;
          case 534:
            r21[11] = r8;
            if (r2) { block = 544; continue; }
            H.close(r6, false);
          case 544:
            r6 = r5.useRef;
            r2 = false;
            r6 = Reflect.apply(r6, r1, [r2]);
            r21[12] = r6;
            r6 = r5.useState;
            r7 = Reflect.apply(r6, r1, [r7]);
            r8 = r7;
            r6 = H.begin(r8);
            r7 = r8;
            step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
            r9 = r6;
            r2 = r9 === r1;
            r36 = void 0;
            if (r2) { block = 598; continue; }
            r36 = r7;
          case 598:
            r7 = void 0;
            if (r2) { block = 628; continue; }
            step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
            r9 = r6;
            r4 = r9 === r1;
            r7 = void 0;
            r2 = r4;
            if (r4) { block = 628; continue; }
            r7 = r8;
            r2 = r4;
          case 628:
            r21[13] = r7;
            if (r2) { block = 638; continue; }
            H.close(r6, false);
          case 638:
            r6 = r10[14];
            r6 = Reflect.apply(r11, r1, [r6]);
            r6 = r6.useRetryFeedback;
            r6 = Reflect.apply(r6, r1, [r22]);
            r39 = r6.pending;
            r6 = r6.run;
            r21[14] = r6;
            r8 = r5.useCallback;
            r6 = r17[2];
            r7 = r6.default;
            r6 = make23929(r21);
            r7 = Reflect.apply(r7, r1, [r6]);
            r6 = [];
            r6[0] = r22;
            r6 = Reflect.apply(r8, r1, [r7, r6]);
            r21[15] = r6;
            r8 = r5.useEffect;
            r7 = [];
            r7[0] = r6;
            r6 = make23930(r21);
            r6 = Reflect.apply(r8, r1, [r6, r7]);
            r7 = r5.useCallback;
            r6 = [];
            r6[0] = r14;
            r6[1] = r15;
            r5 = make23931(r21);
            r19 = Reflect.apply(r7, r1, [r5, r6]);
            r5 = r10[17];
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.useHardwareBack;
            r5 = Reflect.apply(r5, r1, [r19]);
            r5 = r27.status;
            r30 = "ready";
            if (r5 === r30) { block = 806; continue; }
            r40 = [];
            block = 827; continue;
          case 806:
            r7 = r27.channels;
            r6 = r7.filter;
            r5 = make23932(r1);
            r40 = Reflect.apply(r6, r7, [r5]);
          case 827:
            r5 = r27.status;
            if (r5 === r30) { block = 842; continue; }
            r38 = [];
            block = 863; continue;
          case 842:
            r7 = r27.channels;
            r6 = r7.filter;
            r5 = make23933(r1);
            r38 = Reflect.apply(r6, r7, [r5]);
          case 863:
            r18 = r17[10];
            r7 = r18.jsxs;
            r28 = r17[4];
            r6 = r28.KeyboardAvoidingView;
            r5 = {style: null, behavior: "height", children: null};
            r35 = r17[15];
            r8 = r35.flex;
            r5.style = r8;
            r12 = r18.jsx;
            r13 = r17[8];
            r9 = r13.default;
            r8 = {title: null, onBack: null, children: null};
            r23 = "models.channel.listTitle";
            r23 = Reflect.apply(r24, r1, [r23]);
            r8.title = r23;
            r8.onBack = r15;
            r25 = r18.jsxs;
            r23 = r28.ScrollView;
            r15 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", children: null};
            r26 = r35.flex;
            r15.style = r26;
            r26 = r35.container;
            r15.contentContainerStyle = r26;
            r31 = r18.jsx;
            r32 = r17[9];
            r29 = r32.default;
            r26 = {style: null, numberOfLines: 1, children: null};
            r37 = r35.deviceLine;
            r34 = [];
            r34[0] = r37;
            r37 = {color: null};
            r41 = r16.textMuted;
            r37.color = r41;
            r34[1] = r37;
            r26.style = r34;
            r34 = {name: null};
            r33 = r33.name;
            r34.name = r33;
            r33 = "models.channel.deviceLine";
            r33 = Reflect.apply(r24, r1, [r33, r34]);
            r26.children = r33;
            r29 = Reflect.apply(r31, r1, [r29, r26]);
            r26 = [];
            r26[0] = r29;
            r31 = r27.status;
            r29 = "loading";
            if (r31 === r29) { block = 1118; continue; }
            r33 = r27.status;
            r31 = "idle";
            r29 = null;
            if (!(r33 === r31)) { block = 1204; continue; }
          case 1118:
            r34 = r18.jsx;
            r33 = r28.View;
            r31 = {style: null, children: null};
            r37 = r35.loading;
            r31.style = r37;
            r42 = r18.jsx;
            r41 = r28.ActivityIndicator;
            r37 = {color: null, size: "small"};
            r43 = r10[20];
            r43 = Reflect.apply(r11, r1, [r43]);
            r43 = r43.colors;
            r43 = r43.primary;
            r37.color = r43;
            r37 = Reflect.apply(r42, r1, [r41, r37]);
            r31.children = r37;
            r29 = Reflect.apply(r34, r1, [r33, r31]);
          case 1204:
            r26[1] = r29;
            r33 = r27.status;
            r31 = "unavailable";
            r29 = null;
            if (!(r33 === r31)) { block = 1334; continue; }
            r34 = r18.jsx;
            r31 = r10[21];
            r31 = Reflect.apply(r11, r1, [r31]);
            r33 = r31.FailureView;
            r31 = {size: "block", tone: "info", title: null, actions: null};
            r37 = r27.messageKey;
            r37 = Reflect.apply(r24, r1, [r37]);
            r31.title = r37;
            if (r22) { block = 1277; continue; }
            r37 = [];
            block = 1324; continue;
          case 1277:
            r41 = {label: null, busy: null, onPress: null};
            r42 = "models.channel.retry";
            r42 = Reflect.apply(r24, r1, [r42]);
            r41.label = r42;
            r41.busy = r39;
            r39 = make23934(r21);
            r41.onPress = r39;
            r39 = [];
            r39[0] = r41;
            r37 = r39;
          case 1324:
            r31.actions = r37;
            r29 = Reflect.apply(r34, r1, [r33, r31]);
          case 1334:
            r26[2] = r29;
            r29 = null;
            if (!r36) { block = 1407; continue; }
            r34 = r18.jsx;
            r33 = r32.default;
            r31 = {style: null, children: null};
            r39 = r35.errorText;
            r37 = [];
            r37[0] = r39;
            r39 = {color: null};
            r41 = r16.danger;
            r39.color = r41;
            r37[1] = r39;
            r31.style = r37;
            r31.children = r36;
            r29 = Reflect.apply(r34, r1, [r33, r31]);
          case 1407:
            r26[3] = r29;
            r29 = r27.status;
            r27 = null;
            if (!(r29 === r30)) { block = 2114; continue; }
            r30 = r18.jsxs;
            r29 = r18.Fragment;
            r34 = r18.jsxs;
            r33 = r28.View;
            r31 = {style: null, children: null};
            r36 = r35.sectionHead;
            r31.style = r36;
            r39 = r18.jsx;
            r37 = r32.default;
            r36 = {style: null, children: null};
            r42 = r35.groupTitle;
            r41 = [];
            r41[0] = r42;
            r42 = {color: null};
            r43 = r16.textMuted;
            r42.color = r43;
            r41[1] = r42;
            r36.style = r41;
            r41 = "models.channel.custom";
            r41 = Reflect.apply(r24, r1, [r41]);
            r36.children = r41;
            r37 = Reflect.apply(r39, r1, [r37, r36]);
            r36 = [];
            r36[0] = r37;
            r37 = null;
            if (!r22) { block = 1594; continue; }
            r42 = r18.jsx;
            r39 = r17[6];
            r41 = r39.default;
            r39 = {compact: true, title: null, onPress: null};
            r43 = "models.channel.add";
            r43 = Reflect.apply(r24, r1, [r43]);
            r39.title = r43;
            r43 = make23935(r21);
            r39.onPress = r43;
            r37 = Reflect.apply(r42, r1, [r41, r39]);
          case 1594:
            r36[1] = r37;
            r31.children = r36;
            r33 = Reflect.apply(r34, r1, [r33, r31]);
            r31 = [];
            r31[0] = r33;
            r36 = r18.jsx;
            r34 = r28.View;
            r33 = {style: null, children: null};
            r39 = r35.card;
            r37 = [];
            r37[0] = r39;
            r39 = {backgroundColor: null};
            r41 = r16.cardBg;
            r39.backgroundColor = r41;
            r37[1] = r39;
            r33.style = r37;
            r37 = r40.length;
            r0 = 0;
            if (r37 === r0) { block = 1696; continue; }
            r39 = r40.map;
            r37 = make23936(r21);
            r37 = Reflect.apply(r39, r40, [r37]);
            block = 1768; continue;
          case 1696:
            r41 = r18.jsx;
            r40 = r32.default;
            r39 = {style: null, children: null};
            r43 = r35.emptyText;
            r42 = [];
            r42[0] = r43;
            r43 = {color: null};
            r44 = r16.textMuted;
            r43.color = r44;
            r42[1] = r43;
            r39.style = r42;
            r42 = "models.channel.customEmpty";
            r42 = Reflect.apply(r24, r1, [r42]);
            r39.children = r42;
            r37 = Reflect.apply(r41, r1, [r40, r39]);
          case 1768:
            r33.children = r37;
            r33 = Reflect.apply(r36, r1, [r34, r33]);
            r31[1] = r33;
            r36 = r18.jsx;
            r34 = r32.default;
            r33 = {style: null, children: null};
            r39 = r35.groupTitle;
            r37 = [];
            r37[0] = r39;
            r39 = {color: null};
            r40 = r16.textMuted;
            r39.color = r40;
            r37[1] = r39;
            r33.style = r37;
            r37 = "models.channel.external";
            r37 = Reflect.apply(r24, r1, [r37]);
            r33.children = r37;
            r33 = Reflect.apply(r36, r1, [r34, r33]);
            r31[2] = r33;
            r36 = r18.jsx;
            r34 = r28.View;
            r33 = {style: null, children: null};
            r37 = r35.card;
            r28 = [];
            r28[0] = r37;
            r37 = {backgroundColor: null};
            r39 = r16.cardBg;
            r37.backgroundColor = r39;
            r28[1] = r37;
            r33.style = r28;
            r28 = r38.length;
            if (r28 === r0) { block = 1936; continue; }
            r37 = r38.map;
            r28 = make23937(r21);
            r37 = Reflect.apply(r37, r38, [r28]);
            block = 2008; continue;
          case 1936:
            r39 = r18.jsx;
            r38 = r32.default;
            r28 = {style: null, children: null};
            r41 = r35.emptyText;
            r40 = [];
            r40[0] = r41;
            r41 = {color: null};
            r42 = r16.textMuted;
            r41.color = r42;
            r40[1] = r41;
            r28.style = r40;
            r40 = "models.channel.externalEmpty";
            r40 = Reflect.apply(r24, r1, [r40]);
            r28.children = r40;
            r37 = Reflect.apply(r39, r1, [r38, r28]);
          case 2008:
            r28 = {children: null};
            r33.children = r37;
            r33 = Reflect.apply(r36, r1, [r34, r33]);
            r31[3] = r33;
            r34 = r18.jsx;
            r33 = r32.default;
            r32 = {style: null, children: null};
            r36 = r35.noticeText;
            r35 = [];
            r35[0] = r36;
            r36 = {color: null};
            r37 = r16.textMuted;
            r36.color = r37;
            r35[1] = r36;
            r32.style = r35;
            r35 = "models.channel.externalNotice";
            r35 = Reflect.apply(r24, r1, [r35]);
            r32.children = r35;
            r32 = Reflect.apply(r34, r1, [r33, r32]);
            r31[4] = r32;
            r28.children = r31;
            r27 = Reflect.apply(r30, r1, [r29, r28]);
          case 2114:
            r26[4] = r27;
            r15.children = r26;
            r15 = Reflect.apply(r25, r1, [r23, r15]);
            r8.children = r15;
            r9 = Reflect.apply(r12, r1, [r9, r8]);
            r8 = [];
            r8[0] = r9;
            r12 = "form";
            r9 = null;
            if (!(r14 === r12)) { block = 2335; continue; }
            r12 = r18.jsx;
            r10 = r10[22];
            r10 = Reflect.apply(r11, r1, [r10]);
            r11 = r10.PageSlideLayer;
            r10 = {onBack: null, children: null};
            r14 = make23938(r21);
            r10.onBack = r14;
            r15 = r18.jsx;
            r14 = r13.default;
            if (r20) { block = 2220; continue; }
            r13 = "models.channel.addTitle";
            r23 = Reflect.apply(r24, r1, [r13]);
            block = 2229; continue;
          case 2220:
            r13 = "models.channel.editTitle";
            r23 = Reflect.apply(r24, r1, [r13]);
          case 2229:
            r13 = {title: null, onBack: null, children: null};
            r13.title = r23;
            r13.onBack = r19;
            r19 = r18.jsx;
            r18 = r17[14];
            r17 = {api: null, editing: null, onCancel: null, onSaved: null, themeColors: null};
            r17.api = r22;
            r17.editing = r20;
            r22 = make23939(r21);
            r17.onCancel = r22;
            r21 = make23940(r21);
            r17.onSaved = r21;
            r17.themeColors = r16;
            r16 = "new";
            if (!r20) { block = 2308; continue; }
            r16 = r20.id;
          case 2308:
            r16 = Reflect.apply(r19, r1, [r18, r17, r16]);
            r13.children = r16;
            r13 = Reflect.apply(r15, r1, [r14, r13]);
            r10.children = r13;
            r9 = Reflect.apply(r12, r1, [r11, r10]);
          case 2335:
            r8[1] = r9;
            r5.children = r8;
            r5 = Reflect.apply(r7, r1, [r6, r5]);
            return r5;
        }
      }
    }, env);
  }

  // F12706 · AddChannelForm
  function make12706(env) {
    return H.capture(function AddChannelForm(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r25 = env;
            r22 = H.scope(env);
            r5 = arg1;
            r9 = r5.api;
            r22[0] = r9;
            r19 = r5.editing;
            r22[1] = r19;
            r24 = r5.onCancel;
            r6 = r5.onSaved;
            r22[2] = r6;
            r15 = r5.themeColors;
            r22[3] = r15;
            r1 = void 0;
            r22[4] = r1;
            r22[5] = r1;
            r22[6] = r1;
            r22[7] = r1;
            r22[8] = r1;
            r22[9] = r1;
            r22[10] = r1;
            r22[11] = r1;
            r22[12] = r1;
            r22[13] = r1;
            r22[14] = r1;
            r22[15] = r1;
            r22[16] = r1;
            r22[17] = r1;
            r22[18] = r1;
            r22[19] = r1;
            r22[20] = r1;
            r22[21] = r1;
            r22[22] = r1;
            r5 = make23941(r22);
            r22[23] = r5;
            r5 = make23942(r22);
            r22[24] = r5;
            r5 = make23944(r22);
            r22[25] = r5;
            r5 = make23945(r22);
            r22[26] = r5;
            r6 = r25[0];
            r5 = r25[1];
            r5 = r5[12];
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.useT;
            r13 = Reflect.apply(r5, r1, []);
            r22[4] = r13;
            r6 = r25[3];
            r7 = r6.useState;
            r8 = "";
            r5 = r8;
            if (!r19) { block = 222; continue; }
            r5 = r19.name;
          case 222:
            r10 = Reflect.apply(r7, r1, [r5]);
            r7 = r10;
            r5 = H.begin(r7);
            r10 = r7;
            step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
            r11 = r5;
            r2 = r11 === r1;
            r18 = void 0;
            if (r2) { block = 255; continue; }
            r18 = r10;
          case 255:
            r22[5] = r18;
            r17 = void 0;
            if (r2) { block = 289; continue; }
            step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
            r10 = r5;
            r3 = r10 === r1;
            r17 = void 0;
            r2 = r3;
            if (r3) { block = 289; continue; }
            r17 = r7;
            r2 = r3;
          case 289:
            if (r2) { block = 295; continue; }
            H.close(r5, false);
          case 295:
            r7 = r6.useState;
            if (!r19) { block = 325; continue; }
            r11 = r25[13];
            r10 = r11.some;
            r5 = make23946(r22);
            r5 = Reflect.apply(r10, r11, [r5]);
            if (r5) { block = 340; continue; }
          case 325:
            r37 = r25[13];
            r5 = r37[0];
            r5 = r5.id;
            block = 349; continue;
          case 340:
            r5 = r19.protocol;
            r37 = r11;
          case 349:
            r7 = Reflect.apply(r7, r1, [r5]);
            r10 = r7;
            r5 = H.begin(r10);
            r7 = r10;
            step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
            r11 = r5;
            r2 = r11 === r1;
            r32 = void 0;
            if (r2) { block = 382; continue; }
            r32 = r7;
          case 382:
            r22[6] = r32;
            r7 = void 0;
            if (r2) { block = 416; continue; }
            step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
            r11 = r5;
            r3 = r11 === r1;
            r7 = void 0;
            r2 = r3;
            if (r3) { block = 416; continue; }
            r7 = r10;
            r2 = r3;
          case 416:
            r22[7] = r7;
            if (r2) { block = 426; continue; }
            H.close(r5, false);
          case 426:
            r7 = r6.useState;
            r5 = r8;
            if (!r19) { block = 454; continue; }
            r10 = r19.baseUrl;
            r2 = null;
            if (!(r10 == r2)) { block = 451; continue; }
            r10 = r8;
          case 451:
            r5 = r10;
          case 454:
            r10 = Reflect.apply(r7, r1, [r5]);
            r7 = r10;
            r5 = H.begin(r7);
            r10 = r7;
            step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
            r11 = r5;
            r2 = r11 === r1;
            r29 = void 0;
            if (r2) { block = 487; continue; }
            r29 = r10;
          case 487:
            r22[8] = r29;
            r33 = void 0;
            if (r2) { block = 521; continue; }
            step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
            r10 = r5;
            r3 = r10 === r1;
            r33 = void 0;
            r2 = r3;
            if (r3) { block = 521; continue; }
            r33 = r7;
            r2 = r3;
          case 521:
            r22[9] = r33;
            if (r2) { block = 531; continue; }
            H.close(r5, false);
          case 531:
            r5 = r6.useState;
            r10 = Reflect.apply(r5, r1, [r8]);
            r7 = r10;
            r5 = H.begin(r7);
            r10 = r7;
            step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
            r11 = r5;
            r2 = r11 === r1;
            r31 = void 0;
            if (r2) { block = 569; continue; }
            r31 = r10;
          case 569:
            r22[10] = r31;
            r27 = void 0;
            if (r2) { block = 603; continue; }
            step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
            r10 = r5;
            r3 = r10 === r1;
            r27 = void 0;
            r2 = r3;
            if (r3) { block = 603; continue; }
            r27 = r7;
            r2 = r3;
          case 603:
            if (r2) { block = 609; continue; }
            H.close(r5, false);
          case 609:
            r7 = r6.useState;
            if (r19) { block = 623; continue; }
            r5 = [];
            block = 644; continue;
          case 623:
            r12 = r19.models;
            r11 = r12.map;
            r10 = make23947(r1);
            r5 = Reflect.apply(r11, r12, [r10]);
          case 644:
            r7 = Reflect.apply(r7, r1, [r5]);
            r10 = r7;
            r5 = H.begin(r10);
            r7 = r10;
            step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
            r11 = r5;
            r2 = r11 === r1;
            r35 = void 0;
            if (r2) { block = 677; continue; }
            r35 = r7;
          case 677:
            r22[11] = r35;
            r7 = void 0;
            if (r2) { block = 711; continue; }
            step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
            r11 = r5;
            r3 = r11 === r1;
            r7 = void 0;
            r2 = r3;
            if (r3) { block = 711; continue; }
            r7 = r10;
            r2 = r3;
          case 711:
            r22[12] = r7;
            if (r2) { block = 721; continue; }
            H.close(r5, false);
          case 721:
            r7 = r6.useState;
            r5 = make23948(r22);
            r5 = Reflect.apply(r7, r1, [r5]);
            r11 = r5;
            r7 = H.begin(r11);
            r5 = r11;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r5 = r7;
            r2 = r5 === r1;
            r5 = void 0;
            if (r2) { block = 764; continue; }
            r5 = r10;
          case 764:
            r22[13] = r5;
            r10 = void 0;
            if (r2) { block = 798; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r3 = r12 === r1;
            r10 = void 0;
            r2 = r3;
            if (r3) { block = 798; continue; }
            r10 = r11;
            r2 = r3;
          case 798:
            r22[14] = r10;
            if (r2) { block = 808; continue; }
            H.close(r7, false);
          case 808:
            r7 = r6.useState;
            r11 = Reflect.apply(r7, r1, [r8]);
            r10 = r11;
            r7 = H.begin(r10);
            r11 = r10;
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r2 = r12 === r1;
            r30 = void 0;
            if (r2) { block = 846; continue; }
            r30 = r11;
          case 846:
            r22[15] = r30;
            r28 = void 0;
            if (r2) { block = 880; continue; }
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r11 = r7;
            r3 = r11 === r1;
            r28 = void 0;
            r2 = r3;
            if (r3) { block = 880; continue; }
            r28 = r10;
            r2 = r3;
          case 880:
            r22[16] = r28;
            if (r2) { block = 890; continue; }
            H.close(r7, false);
          case 890:
            r7 = r6.useState;
            r2 = false;
            r10 = Reflect.apply(r7, r1, [r2]);
            r11 = r10;
            r7 = H.begin(r11);
            r10 = r11;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r12 = r7;
            r3 = r12 === r1;
            r26 = void 0;
            if (r3) { block = 930; continue; }
            r26 = r10;
          case 930:
            r22[17] = r26;
            r10 = void 0;
            if (r3) { block = 964; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r4 = r12 === r1;
            r10 = void 0;
            r3 = r4;
            if (r4) { block = 964; continue; }
            r10 = r11;
            r3 = r4;
          case 964:
            r22[18] = r10;
            if (r3) { block = 974; continue; }
            H.close(r7, false);
          case 974:
            r7 = r6.useState;
            r10 = Reflect.apply(r7, r1, [r2]);
            r11 = r10;
            r7 = H.begin(r11);
            r10 = r11;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r12 = r7;
            r3 = r12 === r1;
            r23 = void 0;
            if (r3) { block = 1012; continue; }
            r23 = r10;
          case 1012:
            r10 = void 0;
            if (r3) { block = 1042; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r4 = r12 === r1;
            r10 = void 0;
            r3 = r4;
            if (r4) { block = 1042; continue; }
            r10 = r11;
            r3 = r4;
          case 1042:
            r22[19] = r10;
            if (r3) { block = 1052; continue; }
            H.close(r7, false);
          case 1052:
            r7 = r6.useRef;
            r7 = Reflect.apply(r7, r1, [r2]);
            r22[20] = r7;
            r7 = r6.useState;
            r10 = Reflect.apply(r7, r1, [r8]);
            r11 = r10;
            r7 = H.begin(r11);
            r10 = r11;
            step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
            r12 = r7;
            r2 = r12 === r1;
            r20 = void 0;
            if (r2) { block = 1104; continue; }
            r20 = r10;
          case 1104:
            r10 = void 0;
            if (r2) { block = 1134; continue; }
            step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
            r12 = r7;
            r3 = r12 === r1;
            r10 = void 0;
            r2 = r3;
            if (r3) { block = 1134; continue; }
            r10 = r11;
            r2 = r3;
          case 1134:
            r22[21] = r10;
            if (r2) { block = 1144; continue; }
            H.close(r7, false);
          case 1144:
            r7 = r6.useMemo;
            r6 = [];
            r6[0] = r35;
            r6[1] = r5;
            r5 = make23949(r22);
            r5 = Reflect.apply(r7, r1, [r5, r6]);
            r22[22] = r5;
            r6 = globalThis;
            r7 = H.globalValue("Boolean");
            r21 = Reflect.apply(r7, r1, [r9]);
            if (!r21) { block = 1205; continue; }
            r7 = r18.trim;
            r7 = Reflect.apply(r7, r18, []);
            r21 = r7 !== r8;
          case 1205:
            if (!r21) { block = 1221; continue; }
            r7 = r29.trim;
            r7 = Reflect.apply(r7, r29, []);
            r21 = r7 !== r8;
          case 1221:
            if (!r21) { block = 1254; continue; }
            r6 = H.globalValue("Boolean");
            r6 = Reflect.apply(r6, r1, [r19]);
            if (r6) { block = 1251; continue; }
            r7 = r31.trim;
            r7 = Reflect.apply(r7, r31, []);
            r6 = r7 !== r8;
          case 1251:
            r21 = r6;
          case 1254:
            if (!r21) { block = 1268; continue; }
            r5 = r5.length;
            r0 = 0;
            r21 = r5 > r0;
          case 1268:
            if (!r21) { block = 1274; continue; }
            r21 = !r23;
          case 1274:
            r10 = r25[10];
            r7 = r10.jsxs;
            r11 = r25[4];
            r6 = r11.ScrollView;
            r5 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", children: null};
            r12 = r25[15];
            r8 = r12.flex;
            r5.style = r8;
            r8 = r12.container;
            r5.contentContainerStyle = r8;
            r14 = r10.jsx;
            r16 = r25[7];
            r9 = r16.default;
            r8 = {label: null, value: null, onChangeText: null, placeholder: null, autoCapitalize: "none", autoCorrect: false};
            r34 = "models.channel.nameLabel";
            r34 = Reflect.apply(r13, r1, [r34]);
            r8.label = r34;
            r8.value = r18;
            r8.onChangeText = r17;
            r17 = "models.channel.namePlaceholder";
            r17 = Reflect.apply(r13, r1, [r17]);
            r8.placeholder = r17;
            r9 = Reflect.apply(r14, r1, [r9, r8]);
            r8 = [];
            r8[0] = r9;
            r18 = r10.jsx;
            r9 = r25[9];
            r17 = r9.default;
            r14 = {style: null, children: null};
            r36 = r12.fieldLabel;
            r34 = [];
            r34[0] = r36;
            r36 = {color: null};
            r38 = r15.textSecondary;
            r36.color = r38;
            r34[1] = r36;
            r14.style = r34;
            r34 = "models.channel.protocol";
            r34 = Reflect.apply(r13, r1, [r34]);
            r14.children = r34;
            r14 = Reflect.apply(r18, r1, [r17, r14]);
            r8[1] = r14;
            r18 = r10.jsx;
            r17 = r11.View;
            r14 = {style: null, children: null};
            r34 = r12.chips;
            r14.style = r34;
            r36 = r37.map;
            r34 = make23950(r22);
            r34 = Reflect.apply(r36, r37, [r34]);
            r14.children = r34;
            r14 = Reflect.apply(r18, r1, [r17, r14]);
            r8[2] = r14;
            r18 = "google-generative-ai";
            r17 = null;
            if (!(r32 === r18)) { block = 1617; continue; }
            r34 = r10.jsx;
            r32 = r9.default;
            r18 = {style: null, children: null};
            r37 = r12.noticeText;
            r36 = [];
            r36[0] = r37;
            r37 = {color: null};
            r38 = r15.textMuted;
            r37.color = r38;
            r36[1] = r37;
            r18.style = r36;
            r36 = "modelSearch.geminiHint";
            r36 = Reflect.apply(r13, r1, [r36]);
            r18.children = r36;
            r17 = Reflect.apply(r34, r1, [r32, r18]);
          case 1617:
            r8[3] = r17;
            r32 = r10.jsx;
            r18 = r16.default;
            r17 = {label: null, value: null, onChangeText: null, placeholder: null, autoCapitalize: "none", autoCorrect: false, keyboardType: "url"};
            r34 = "models.channel.baseUrlLabel";
            r34 = Reflect.apply(r13, r1, [r34]);
            r17.label = r34;
            r17.value = r29;
            r17.onChangeText = r33;
            r33 = "models.channel.baseUrlPlaceholder";
            r33 = Reflect.apply(r13, r1, [r33]);
            r17.placeholder = r33;
            r17 = Reflect.apply(r32, r1, [r18, r17]);
            r8[4] = r17;
            r18 = r10.jsx;
            r17 = r16.default;
            r16 = {label: null, value: null, onChangeText: null, placeholder: null, autoCapitalize: "none", autoCorrect: false, secureTextEntry: true};
            r32 = "models.channel.apiKeyLabel";
            r32 = Reflect.apply(r13, r1, [r32]);
            r16.label = r32;
            r16.value = r31;
            r16.onChangeText = r27;
            if (r19) { block = 1740; continue; }
            r19 = "models.channel.apiKeyNew";
            r19 = Reflect.apply(r13, r1, [r19]);
            block = 1749; continue;
          case 1740:
            r27 = "models.channel.apiKeyKeep";
            r19 = Reflect.apply(r13, r1, [r27]);
          case 1749:
            r16.placeholder = r19;
            r16 = Reflect.apply(r18, r1, [r17, r16]);
            r8[5] = r16;
            r19 = r10.jsx;
            r18 = r25[6];
            r17 = r18.default;
            if (r26) { block = 1791; continue; }
            r16 = "models.channel.discover";
            r27 = Reflect.apply(r13, r1, [r16]);
            block = 1800; continue;
          case 1791:
            r16 = "models.channel.discovering";
            r27 = Reflect.apply(r13, r1, [r16]);
          case 1800:
            r16 = {title: null, variant: "ghost", disabled: null, onPress: null, style: null};
            r16.title = r27;
            if (r26) { block = 1820; continue; }
            r26 = r23;
          case 1820:
            if (r26) { block = 1835; continue; }
            r27 = r29.trim;
            r27 = Reflect.apply(r27, r29, []);
            r26 = !r27;
          case 1835:
            r16.disabled = r26;
            r26 = make23951(r22);
            r16.onPress = r26;
            r26 = r12.discoverButton;
            r16.style = r26;
            r16 = Reflect.apply(r19, r1, [r17, r16]);
            r8[6] = r16;
            r16 = r35.length;
            r0 = 0;
            r2 = r16 > r0;
            r16 = null;
            if (!r2) { block = 2074; continue; }
            r26 = r10.jsxs;
            r19 = r10.Fragment;
            r17 = {children: null};
            r31 = r10.jsx;
            r29 = r9.default;
            r27 = {style: null, children: null};
            r33 = r12.fieldLabel;
            r32 = [];
            r32[0] = r33;
            r33 = {color: null};
            r34 = r15.textSecondary;
            r33.color = r34;
            r32[1] = r33;
            r27.style = r32;
            r32 = "models.channel.modelList";
            r32 = Reflect.apply(r13, r1, [r32]);
            r27.children = r32;
            r29 = Reflect.apply(r31, r1, [r29, r27]);
            r27 = [];
            r27[0] = r29;
            r32 = r10.jsx;
            r31 = r11.View;
            r29 = {style: null, children: null};
            r34 = r12.card;
            r33 = [];
            r33[0] = r34;
            r34 = {backgroundColor: null};
            r36 = r15.cardBg;
            r34.backgroundColor = r36;
            r33[1] = r34;
            r29.style = r33;
            r34 = r35.map;
            r33 = make23952(r22);
            r33 = Reflect.apply(r34, r35, [r33]);
            r29.children = r33;
            r29 = Reflect.apply(r32, r1, [r31, r29]);
            r27[1] = r29;
            r17.children = r27;
            r16 = Reflect.apply(r26, r1, [r19, r17]);
          case 2074:
            r29 = make23943(r22);
            r8[7] = r16;
            r19 = r10.jsxs;
            r17 = r11.View;
            r16 = {style: null, children: null};
            r27 = r12.manualRow;
            r26 = [];
            r26[0] = r27;
            r27 = {backgroundColor: null};
            r31 = r15.cardBg;
            r27.backgroundColor = r31;
            r26[1] = r27;
            r16.style = r26;
            r27 = r10.jsx;
            r25 = r25[5];
            r26 = r25.default;
            r25 = {value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, autoCapitalize: "none", autoCorrect: false, style: null};
            r25.value = r30;
            r25.onChangeText = r28;
            r28 = "models.channel.manualPlaceholder";
            r28 = Reflect.apply(r13, r1, [r28]);
            r25.placeholder = r28;
            r28 = r15.placeholder;
            r25.placeholderTextColor = r28;
            r31 = r12.manualInput;
            r28 = [];
            r28[0] = r31;
            r31 = {color: null};
            r32 = r15.text;
            r31.color = r32;
            r28[1] = r31;
            r25.style = r28;
            r26 = Reflect.apply(r27, r1, [r26, r25]);
            r25 = [];
            r25[0] = r26;
            r28 = r10.jsx;
            r27 = r18.default;
            r26 = {compact: true, variant: "ghost", title: null, onPress: null, disabled: null};
            r31 = "models.channel.manualAdd";
            r31 = Reflect.apply(r13, r1, [r31]);
            r26.title = r31;
            r26.onPress = r29;
            r29 = r30.trim;
            r29 = Reflect.apply(r29, r30, []);
            r2 = !r29;
            r26.disabled = r2;
            r26 = Reflect.apply(r28, r1, [r27, r26]);
            r25[1] = r26;
            r16.children = r25;
            r16 = Reflect.apply(r19, r1, [r17, r16]);
            r8[8] = r16;
            r14 = null;
            if (!r20) { block = 2387; continue; }
            r19 = r10.jsx;
            r17 = r9.default;
            r16 = {style: null, children: null};
            r26 = r12.errorText;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r15.danger;
            r26.color = r27;
            r25[1] = r26;
            r16.style = r25;
            r16.children = r20;
            r14 = Reflect.apply(r19, r1, [r17, r16]);
          case 2387:
            r8[9] = r14;
            r16 = r10.jsxs;
            r14 = r11.View;
            r11 = {style: null, children: null};
            r17 = r12.actions;
            r11.style = r17;
            r20 = r10.jsx;
            r19 = r18.default;
            r17 = {title: null, variant: "ghost", onPress: null, style: null, disabled: null};
            r25 = "models.channel.cancel";
            r25 = Reflect.apply(r13, r1, [r25]);
            r17.title = r25;
            r17.onPress = r24;
            r24 = r12.action;
            r17.style = r24;
            r17.disabled = r23;
            r19 = Reflect.apply(r20, r1, [r19, r17]);
            r17 = [];
            r17[0] = r19;
            r20 = r10.jsx;
            r19 = r18.default;
            if (r23) { block = 2505; continue; }
            r18 = "models.channel.save";
            r24 = Reflect.apply(r13, r1, [r18]);
            block = 2514; continue;
          case 2505:
            r18 = "models.channel.saving";
            r24 = Reflect.apply(r13, r1, [r18]);
          case 2514:
            r18 = {title: null, loading: null, onPress: null, style: null, disabled: null};
            r18.title = r24;
            r18.loading = r23;
            r22 = make23953(r22);
            r18.onPress = r22;
            r22 = r12.action;
            r18.style = r22;
            r2 = !r21;
            r18.disabled = r2;
            r18 = Reflect.apply(r20, r1, [r19, r18]);
            r17[1] = r18;
            r11.children = r17;
            r11 = Reflect.apply(r16, r1, [r14, r11]);
            r8[10] = r11;
            r11 = r10.jsx;
            r10 = r9.default;
            r9 = {style: null, children: null};
            r14 = r12.noticeText;
            r12 = [];
            r12[0] = r14;
            r14 = {color: null};
            r15 = r15.textMuted;
            r14.color = r15;
            r12[1] = r14;
            r9.style = r12;
            r12 = "models.channel.saveNotice";
            r12 = Reflect.apply(r13, r1, [r12]);
            r9.children = r12;
            r9 = Reflect.apply(r11, r1, [r10, r9]);
            r8[11] = r9;
            r5.children = r8;
            r5 = Reflect.apply(r7, r1, [r6, r5]);
            return r5;
        }
      }
    }, env);
  }

  // F23927 · removeChannel
  function make23927(env) {
    return H.capture(function removeChannel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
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

  // F23928 · _removeChannel
  function make23928(env) {
    return H.capture(function _removeChannel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make32431(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F23929
  function make23929(env) {
    return H.capture(function fn23929() {
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      scope[2] = 0;
      return H.generator(make32432(scope));
    }, env);
  }

  // F23930
  function make23930(env) {
    return H.capture(function fn23930() {
      const value = env[15];
      value();
      return void 0;
    }, env);
  }

  // F23931
  function make23931(env) {
    return H.capture(function fn23931() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[5];
      r2 = "form";
      if (!(r3 === r2)) {
        r2 = r1[1];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, []);
        return r0;
      }
      r2 = r1[6];
      r1 = "list";
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F23932
  function make23932(env) {
    return H.capture(function fn23932(arg1) {
      const get_source = arg1.source;
      return get_source === "custom";
    }, env);
  }

  // F23933
  function make23933(env) {
    return H.capture(function fn23933(arg1) {
      const get_source = arg1.source;
      return get_source === "external";
    }, env);
  }

  // F23934 · onPress
  function make23934(env) {
    return H.capture(function onPress() {
      const value = env[14];
      const value2 = env[15];
      return value(value2);
    }, env);
  }

  // F23935 · onPress
  function make23935(env) {
    return H.capture(function onPress() {
      const value = env[7];
      value(null);
      const value2 = env[6];
      value2("form");
      return void 0;
    }, env);
  }

  // F23936
  function make23936(env) {
    return H.capture(function fn23936(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      r21 = env;
      r19 = H.scope(env);
      r3 = arg1;
      r19[0] = r3;
      r4 = env.p;
      r17 = r4[10];
      r6 = r17.jsxs;
      r5 = r4[3];
      r5 = r5.default;
      r5 = r5.Fragment;
      r0 = 0;
      r7 = arg2;
      r1 = r7 > r0;
      r8 = null;
      if (r1) {
        r10 = r17.jsx;
        r7 = r4[4];
        r9 = r7.View;
        r7 = {style: null};
        r11 = r4[15];
        r12 = r11.separator;
        r11 = [];
        r11[0] = r12;
        r12 = {backgroundColor: null};
        r13 = r21[2];
        r13 = r13.border;
        r12.backgroundColor = r13;
        r11[1] = r12;
        r7.style = r11;
        r1 = void 0;
        r8 = Reflect.apply(r10, r1, [r9, r7]);
      }
      r7 = [];
      r7[0] = r8;
      r10 = r17.jsxs;
      r12 = r4[4];
      r9 = r12.View;
      r8 = {style: null, children: null};
      r15 = r4[15];
      r11 = r15.row;
      r8.style = r11;
      r14 = r17.jsxs;
      r13 = r12.View;
      r11 = {style: null, children: null};
      r16 = r15.rowCopy;
      r11.style = r16;
      r22 = r17.jsx;
      r16 = r4[9];
      r20 = r16.default;
      r18 = {style: null, numberOfLines: 1, children: null};
      r24 = r15.rowTitle;
      r23 = [];
      r23[0] = r24;
      r24 = {color: null};
      r25 = r21[2];
      r26 = r25.text;
      r24.color = r26;
      r23[1] = r24;
      r18.style = r23;
      r23 = r3.name;
      r18.children = r23;
      r1 = void 0;
      r20 = Reflect.apply(r22, r1, [r20, r18]);
      r18 = [];
      r18[0] = r20;
      r23 = r17.jsxs;
      r22 = r16.default;
      r20 = {style: null, numberOfLines: 1, children: null};
      r24 = r15.rowSummary;
      r16 = [];
      r16[0] = r24;
      r24 = {color: null};
      r25 = r25.textMuted;
      r24.color = r25;
      r16[1] = r24;
      r20.style = r16;
      r16 = r21[3];
      r24 = r3.keySet;
      r25 = "models.channel.summary";
      r2 = false;
      if (!(!(r24 === r2))) {
        r25 = "models.channel.summaryNoKey";
      }
      r24 = {count: null};
      r26 = r3.models;
      r26 = r26.length;
      r24.count = r26;
      r25 = Reflect.apply(r16, r1, [r25, r24]);
      r24 = [];
      r24[0] = r25;
      r26 = r3.baseUrl;
      r25 = "";
      if (r26) {
        r28 = r3.baseUrl;
        r26 = globalThis;
        r26 = H.globalValue("HermesInternal");
        r27 = r26.concat;
        r26 = " · ";
        r25 = Reflect.apply(r27, r26, [r28]);
      }
      r24[1] = r25;
      r20.children = r24;
      r20 = Reflect.apply(r23, r1, [r22, r20]);
      r18[1] = r20;
      r11.children = r18;
      r13 = Reflect.apply(r14, r1, [r13, r11]);
      r11 = [];
      r11[0] = r13;
      r14 = r17.jsxs;
      r13 = r12.View;
      r12 = {style: null, children: null};
      r15 = r15.rowActions;
      r12.style = r15;
      r22 = r17.jsx;
      r4 = r4[6];
      r18 = r4.default;
      r15 = {variant: "ghost", compact: true, title: null, disabled: null, onPress: null};
      r20 = "models.channel.edit";
      r20 = Reflect.apply(r16, r1, [r20]);
      r15.title = r20;
      r20 = globalThis;
      r23 = H.globalValue("Boolean");
      r21 = r21[10];
      r23 = Reflect.apply(r23, r1, [r21]);
      r15.disabled = r23;
      r23 = make32433(r19);
      r15.onPress = r23;
      r18 = Reflect.apply(r22, r1, [r18, r15]);
      r15 = [];
      r15[0] = r18;
      r18 = r17.jsx;
      r17 = r4.default;
      r4 = r3.id;
      if (!(r21 === r4)) {
        r4 = "models.channel.delete";
        r22 = Reflect.apply(r16, r1, [r4]);
      } else {
        r4 = "models.channel.deleting";
        r22 = Reflect.apply(r16, r1, [r4]);
      }
      r4 = {children: null};
      r16 = {variant: "danger", compact: true, title: null, disabled: null, onPress: null};
      r16.title = r22;
      r20 = H.globalValue("Boolean");
      r20 = Reflect.apply(r20, r1, [r21]);
      r16.disabled = r20;
      r19 = make32434(r19);
      r16.onPress = r19;
      r16 = Reflect.apply(r18, r1, [r17, r16]);
      r15[1] = r16;
      r12.children = r15;
      r12 = Reflect.apply(r14, r1, [r13, r12]);
      r11[1] = r12;
      r8.children = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r7[1] = r8;
      r4.children = r7;
      r3 = r3.id;
      r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F23937
  function make23937(env) {
    return H.capture(function fn23937(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      r3 = env;
      r13 = env.p;
      r15 = r13[10];
      r5 = r15.jsxs;
      r2 = r13[3];
      r2 = r2.default;
      r4 = r2.Fragment;
      r0 = 0;
      r2 = arg2;
      r1 = r2 > r0;
      r7 = null;
      if (r1) {
        r8 = r15.jsx;
        r2 = r13[4];
        r6 = r2.View;
        r2 = {style: null};
        r9 = r13[15];
        r10 = r9.separator;
        r9 = [];
        r9[0] = r10;
        r10 = {backgroundColor: null};
        r11 = r3[2];
        r11 = r11.border;
        r10.backgroundColor = r11;
        r9[1] = r10;
        r2.style = r9;
        r1 = void 0;
        r7 = Reflect.apply(r8, r1, [r6, r2]);
      }
      r2 = arg1;
      r6 = [];
      r6[0] = r7;
      r9 = r15.jsx;
      r10 = r13[4];
      r8 = r10.View;
      r7 = {style: null, children: null};
      r17 = r13[15];
      r11 = r17.row;
      r7.style = r11;
      r12 = r15.jsxs;
      r11 = r10.View;
      r10 = {style: null, children: null};
      r14 = r17.rowCopy;
      r10.style = r14;
      r18 = r15.jsx;
      r14 = r13[9];
      r16 = r14.default;
      r13 = {style: null, numberOfLines: 1, children: null};
      r19 = r17.rowTitle;
      r20 = [];
      r20[0] = r19;
      r21 = {color: null};
      r19 = r3[2];
      r22 = r19.textMuted;
      r21.color = r22;
      r20[1] = r21;
      r13.style = r20;
      r20 = r2.name;
      r13.children = r20;
      r1 = void 0;
      r16 = Reflect.apply(r18, r1, [r16, r13]);
      r13 = [];
      r13[0] = r16;
      r16 = r15.jsx;
      r15 = r14.default;
      r14 = {style: null, numberOfLines: 1, children: null};
      r18 = r17.rowSummaryDisabled;
      r17 = [];
      r17[0] = r18;
      r18 = {color: null};
      r19 = r19.textMuted;
      r18.color = r19;
      r17[1] = r18;
      r14.style = r17;
      r19 = r3[3];
      r3 = r2.active;
      r18 = "models.channel.externalSummary";
      if (r3) {
        r18 = "models.channel.externalSummaryActive";
      }
      r3 = {children: null};
      r17 = {count: null};
      r20 = r2.models;
      r20 = r20.length;
      r17.count = r20;
      r17 = Reflect.apply(r19, r1, [r18, r17]);
      r14.children = r17;
      r14 = Reflect.apply(r16, r1, [r15, r14]);
      r13[1] = r14;
      r10.children = r13;
      r10 = Reflect.apply(r12, r1, [r11, r10]);
      r7.children = r10;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r6[1] = r7;
      r3.children = r6;
      r2 = r2.id;
      r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F23938 · onBack
  function make23938(env) {
    return H.capture(function onBack() {
      const value = env[6];
      value("list");
      const value2 = env[7];
      value2(null);
      return void 0;
    }, env);
  }

  // F23939 · onCancel
  function make23939(env) {
    return H.capture(function onCancel() {
      const value = env[6];
      value("list");
      const value2 = env[7];
      value2(null);
      return void 0;
    }, env);
  }

  // F23940 · onSaved
  function make23940(env) {
    return H.capture(function onSaved() {
      const value = env[6];
      value("list");
      const value2 = env[7];
      value2(null);
      const value3 = env[15];
      value3();
      return void 0;
    }, env);
  }

  // F23941 · discover
  function make23941(env) {
    return H.capture(function discover() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[24];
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

  // F23942 · _discover
  function make23942(env) {
    return H.capture(function _discover() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make32435(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[24] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F23943 · addManual
  function make23943(env) {
    return H.capture(function addManual() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = H.scope(null);
      r4 = r1[15];
      r3 = r4.trim;
      r3 = Reflect.apply(r3, r4, []);
      r2[0] = r3;
      if (!(r3)) {
        r0 = void 0;
        return r0;
      }
      r5 = r1[11];
      r4 = r5.some;
      r3 = make32436(r2);
      r3 = Reflect.apply(r4, r5, [r3]);
      if (!(r3)) {
        r4 = r1[12];
        r0 = void 0;
        r3 = make32437(r2);
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r1[14];
        r2 = make32438(r2);
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r1[16];
        r3 = "";
        r2 = Reflect.apply(r2, r0, [r3]);
        r2 = r1[21];
        r2 = Reflect.apply(r2, r0, [r3]);
        return r0;
      }
      r2 = r1[21];
      r3 = r1[4];
      r1 = "models.channel.err.duplicate";
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F23944 · save
  function make23944(env) {
    return H.capture(function save() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[26];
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

  // F23945 · _save
  function make23945(env) {
    return H.capture(function _save() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make32439(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[26] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F23946
  function make23946(env) {
    return H.capture(function fn23946(arg1) {
      const get_id = arg1.id;
      const value = env[1];
      const get_protocol = value.protocol;
      return get_id === get_protocol;
    }, env);
  }

  // F23947
  function make23947(env) {
    return H.capture(function fn23947(arg1) {
      const value = {id: null, name: null};
      const get_id = arg1.id;
      value.id = get_id;
      const get_name = arg1.name;
      value.name = get_name;
      return value;
    }, env);
  }

  // F23948
  function make23948(env) {
    return H.capture(function fn23948() {
      var r0, r1, r2, r3, r4, r5, r6, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = {};
              r1 = env;
              r2 = r1[1];
              if (r2) { block = 18; continue; }
              r1 = [];
              block = 24; continue;
            case 18:
              handler = -1;
              r1 = r2.models;
            case 24:
              handler = -1;
              r4 = r1;
              r2 = H.begin(r4);
              r3 = true;
              r1 = void 0;
            case 34:
              handler = -1;
              r5 = r4;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r1) { block = 66; continue; }
              handler = 59;
              r5 = r5.id;
              r0[r5] = r3;
              block = 34; continue;
            case 59:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 66:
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

  // F23949
  function make23949(env) {
    return H.capture(function fn23949() {
      const value = env[11];
      const get_filter = value.filter;
      const value2 = make32440(env);
      return Reflect.apply(get_filter, value, [value2]);
    }, env);
  }

  // F23950
  function make23950(env) {
    return H.capture(function fn23950(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r2 = env;
      r9 = H.scope(env);
      r1 = arg1;
      r9[0] = r1;
      r6 = env.p;
      r7 = r6[10];
      r4 = r7.jsx;
      r3 = r6[4];
      r3 = r3.TouchableOpacity;
      r8 = r6[15];
      r5 = r8.chip;
      r11 = [];
      r11[0] = r5;
      r10 = r2[6];
      r5 = r1.id;
      if (!(r10 === r5)) {
        r5 = r2[3];
        r13 = r5.surface;
      } else {
        r12 = r2[3];
        r13 = r12.primary;
        r5 = r12;
      }
      r2 = {style: null, onPress: null, accessibilityRole: "button", accessibilityState: null, children: null};
      r12 = {backgroundColor: null};
      r12.backgroundColor = r13;
      r11[1] = r12;
      r2.style = r11;
      r9 = make32441(r9);
      r2.onPress = r9;
      r9 = {selected: null};
      r11 = r1.id;
      r0 = r10 === r11;
      r9.selected = r0;
      r2.accessibilityState = r9;
      r7 = r7.jsx;
      r6 = r6[9];
      r6 = r6.default;
      r9 = r8.chipText;
      r8 = [];
      r8[0] = r9;
      r9 = r1.id;
      if (!(r10 === r9)) {
        r10 = r5.text;
      } else {
        r10 = r5.white;
      }
      r5 = {style: null, children: null};
      r9 = {color: null};
      r9.color = r10;
      r8[1] = r9;
      r5.style = r8;
      r8 = r1.label;
      r5.children = r8;
      r0 = void 0;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r2.children = r5;
      r1 = r1.id;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F23951 · onPress
  function make23951(env) {
    return H.capture(function onPress() {
      const value = env[23];
      value();
      return void 0;
    }, env);
  }

  // F23952
  function make23952(env) {
    return H.capture(function fn23952(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      r17 = env;
      r10 = H.scope(env);
      r2 = arg1;
      r10[0] = r2;
      r3 = env.p;
      r15 = r3[10];
      r5 = r15.jsxs;
      r4 = r3[3];
      r4 = r4.default;
      r4 = r4.Fragment;
      r0 = 0;
      r6 = arg2;
      r1 = r6 > r0;
      r7 = null;
      if (r1) {
        r9 = r15.jsx;
        r6 = r3[4];
        r8 = r6.View;
        r6 = {style: null};
        r11 = r3[15];
        r12 = r11.separator;
        r11 = [];
        r11[0] = r12;
        r12 = {backgroundColor: null};
        r13 = r17[3];
        r13 = r13.border;
        r12.backgroundColor = r13;
        r11[1] = r12;
        r6.style = r11;
        r1 = void 0;
        r7 = Reflect.apply(r9, r1, [r8, r6]);
      }
      r6 = [];
      r6[0] = r7;
      r9 = r15.jsxs;
      r12 = r3[4];
      r8 = r12.TouchableOpacity;
      r7 = {style: null, onPress: null, accessibilityRole: "checkbox", accessibilityState: null, children: null};
      r11 = r3[15];
      r13 = r11.row;
      r7.style = r13;
      r10 = make32442(r10);
      r7.onPress = r10;
      r10 = {checked: null};
      r13 = globalThis;
      r16 = H.globalValue("Boolean");
      r18 = r17[13];
      r13 = r2.id;
      r13 = r18[r13];
      r1 = void 0;
      r13 = Reflect.apply(r16, r1, [r13]);
      r10.checked = r13;
      r7.accessibilityState = r10;
      r16 = r15.jsxs;
      r13 = r12.View;
      r10 = {style: null, children: null};
      r19 = r11.rowCopy;
      r10.style = r19;
      r22 = r15.jsx;
      r21 = r3[9];
      r20 = r21.default;
      r19 = {style: null, numberOfLines: 1, children: null};
      r24 = r11.rowTitle;
      r23 = [];
      r23[0] = r24;
      r24 = {color: null};
      r17 = r17[3];
      r25 = r17.text;
      r24.color = r25;
      r23[1] = r24;
      r19.style = r23;
      r23 = r2.name;
      r19.children = r23;
      r20 = Reflect.apply(r22, r1, [r20, r19]);
      r19 = [];
      r19[0] = r20;
      r23 = r2.id;
      r22 = r2.name;
      r20 = null;
      if (!(r23 === r22)) {
        r23 = r15.jsx;
        r22 = r21.default;
        r21 = {style: null, numberOfLines: 1, children: null};
        r25 = r11.rowSummary;
        r24 = [];
        r24[0] = r25;
        r25 = {color: null};
        r26 = r17.textMuted;
        r25.color = r26;
        r24[1] = r25;
        r21.style = r24;
        r24 = r2.id;
        r21.children = r24;
        r20 = Reflect.apply(r23, r1, [r22, r21]);
      }
      r19[1] = r20;
      r10.children = r19;
      r13 = Reflect.apply(r16, r1, [r13, r10]);
      r10 = [];
      r10[0] = r13;
      r13 = r15.jsx;
      r12 = r12.View;
      r11 = r11.check;
      r16 = [];
      r16[0] = r11;
      r11 = r2.id;
      r11 = r18[r11];
      if (!(r11)) {
        r20 = r17.border;
      } else {
        r20 = r17.primary;
      }
      r11 = {style: null, children: null};
      r19 = {borderColor: null};
      r19.borderColor = r20;
      r16[1] = r19;
      r11.style = r16;
      r16 = r2.id;
      r16 = r18[r16];
      r14 = null;
      if (r16) {
        r16 = r15.jsx;
        r15 = r3[0];
        r3 = r3[1];
        r3 = r3[23];
        r3 = Reflect.apply(r15, r1, [r3]);
        r15 = r3.IconCheckOutline16;
        r3 = {size: 12, color: null};
        r17 = r17.primary;
        r3.color = r17;
        r14 = Reflect.apply(r16, r1, [r15, r3]);
      }
      r3 = {children: null};
      r11.children = r14;
      r11 = Reflect.apply(r13, r1, [r12, r11]);
      r10[1] = r11;
      r7.children = r10;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      r6[1] = r7;
      r3.children = r6;
      r2 = r2.id;
      r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F23953 · onPress
  function make23953(env) {
    return H.capture(function onPress() {
      const value = env[25];
      value();
      return void 0;
    }, env);
  }

  // F32431
  function make32431(env) {
    return H.capture(function fn32431(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make36838(scope));
    }, env);
  }

  // F32432 · ?anon_0_
  function make32432(env) {
    return H.capture(function fn32432() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 533; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = void 0;
              r8 = env.p;
              if (r6 === r7) { block = 499; continue; }
            case 49:
              handler = 471;
              r2 = r4;
              r1[4] = r4;
              r6 = r1[3];
              if (r10 === r6) { block = 223; continue; }
              if (r5 === r6) { block = 174; continue; }
              if (r3 === r5) { block = 165; continue; }
              if (r3 === r4) { block = 142; continue; }
              r12 = r1[0];
              r6 = r1[1];
              r12[0] = r0;
              r11 = r6[9];
              r6 = {status: "ready", channels: null};
              r12 = r12[0];
              r12 = r12.items;
              r6.channels = r12;
              r6 = Reflect.apply(r11, r9, [r6]);
              r1[2] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 142:
              handler = 471;
              r1[2] = r10;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 165:
              handler = 471;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 174:
              handler = 471;
              r6 = r1[0];
              r11 = r1[1];
              r1[2] = r10;
              r11 = r11[9];
              r6 = r6.p.p;
              r6 = make36842(r6);
              r6 = Reflect.apply(r11, r9, [r6]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 223:
              handler = 471;
              if (r3 === r5) { block = 462; continue; }
              if (r3 === r4) { block = 443; continue; }
              r1[1] = r8;
              r6 = H.scope(r8);
              r1[0] = r6;
              r6[0] = r9;
              r12 = r8[0];
              r11 = r8[9];
              if (r12) { block = 313; continue; }
              r6 = {status: "unavailable", messageKey: null};
              r13 = r8.p;
              r13 = r13[12];
              r6.messageKey = r13;
              r6 = Reflect.apply(r11, r9, [r6]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 313:
              handler = 471;
              r6 = make36839(r9);
              r6 = Reflect.apply(r11, r9, [r6]);
              r1[2] = r5;
              r6 = r8.p;
              r14 = r6[0];
              r13 = r6[1];
              r6 = r13[15];
              r6 = Reflect.apply(r14, r9, [r6]);
              r11 = r6.loadCatalog;
              r6 = {session: null, kind: "channels", call: null, onCached: null};
              r13 = r13[16];
              r13 = Reflect.apply(r14, r9, [r13]);
              r13 = r13.catalogIdentity;
              r12 = r12.session;
              r12 = Reflect.apply(r13, r9, [r12]);
              r6.session = r12;
              r12 = make36840(r8);
              r6.call = r12;
              r12 = make36841(r8);
              r6.onCached = r12;
              r11 = Reflect.apply(r11, r9, [r6]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r11;
              return r6;
            case 443:
              handler = 471;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 462:
              handler = 471;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 471:
              handler = -1;
              r6 = caught;
              r11 = r1[2];
              if (r10 === r11) { block = 490; continue; }
              r1[3] = r5;
              block = 49; continue;
            case 490:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 499:
              handler = -1;
              if (r3 === r5) { block = 531; continue; }
              if (r3 === r4) { block = 519; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 519:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 531:
              handler = -1;
              throw r0;
            case 533:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F32433 · onPress
  function make32433(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[7];
      const value2 = env[0];
      value(value2);
      const value3 = get_p[6];
      value3("form");
      return void 0;
    }, env);
  }

  // F32434 · onPress
  function make32434(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[16];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  // F32435
  function make32435(env) {
    return H.capture(function fn32435() {
      const scope = H.scope(env);
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make36843(scope));
    }, env);
  }

  // F32436
  function make32436(env) {
    return H.capture(function fn32436(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F32437
  function make32437(env) {
    return H.capture(function fn32437(arg1) {
      const value = [];
      const value2 = H.append(value, arg1, 0);
      const value3 = {id: null, name: null};
      const value4 = env[0];
      value3.id = value4;
      value3.name = value4;
      H.own(value, value2, value3, true);
      return value;
    }, env);
  }

  // F32438
  function make32438(env) {
    return H.capture(function fn32438(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      H.own(value, value2, true, true);
      return value;
    }, env);
  }

  // F32439
  function make32439(env) {
    return H.capture(function fn32439() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36844(scope));
    }, env);
  }

  // F32440
  function make32440(env) {
    return H.capture(function fn32440(arg1) {
      const value = env[13];
      const get_id = arg1.id;
      return value[get_id];
    }, env);
  }

  // F32441 · onPress
  function make32441(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r2 = env;
      r2 = r2[0];
      r3 = r2.id;
      r2 = r1[6];
      if (!(r3 === r2)) {
        r2 = r1[7];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r3]);
        r3 = r1[12];
        r2 = [];
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r1[14];
        r2 = {};
        r2 = Reflect.apply(r3, r0, [r2]);
        r3 = r1[16];
        r2 = "";
        r3 = Reflect.apply(r3, r0, [r2]);
        r1 = r1[21];
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32442 · onPress
  function make32442(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[14];
      const value2 = make36845(env);
      return value(value2);
    }, env);
  }

  // F36838 · ?anon_0_
  function make36838(env) {
    return H.capture(function fn36838(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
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
              if (r0 === r4) { block = 1186; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r22 = r2;
              r7 = 3;
              r5 = 1;
              r21 = 4;
              r20 = 0;
              r19 = "common.delete";
              r18 = void 0;
              r17 = "models.channel.deleteMessageWithUrl";
              r16 = "models.channel.deleteMessage";
              r15 = "models.channel.deleteTitle";
              r14 = true;
              r13 = "ready";
              r12 = env.p;
              r11 = false;
              r10 = "";
              r9 = 5;
              r8 = "channels";
              if (r22 === r7) { block = 1152; continue; }
            case 87:
              handler = 1091;
              r2 = r4;
              r1[6] = r4;
              r22 = r1[5];
              if (r20 === r22) { block = 741; continue; }
              if (r5 === r22) { block = 714; continue; }
              if (r4 === r22) { block = 494; continue; }
              if (r7 === r22) { block = 468; continue; }
              if (r21 === r22) { block = 327; continue; }
              if (r3 === r5) { block = 318; continue; }
              if (r3 === r4) { block = 264; continue; }
              r22 = r1[2];
              r24 = r22.p;
              r25 = r24[0];
              r23 = r24[1];
              r23 = r23[18];
              r23 = Reflect.apply(r25, r18, [r23]);
              r25 = r23.dropModelCatalogCache;
              r23 = r22[0];
              r23 = r23.session;
              r23 = Reflect.apply(r25, r18, [r23]);
              r25 = r24[0];
              r23 = r24[1];
              r23 = r23[15];
              r23 = Reflect.apply(r25, r18, [r23]);
              r23 = r23.forgetCatalog;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[16];
              r24 = Reflect.apply(r25, r18, [r24]);
              r24 = r24.catalogIdentity;
              r22 = r22[0];
              r22 = r22.session;
              r22 = Reflect.apply(r24, r18, [r22]);
              r22 = Reflect.apply(r23, r18, [r22, r8]);
              r1[4] = r4;
              block = 414; continue;
            case 264:
              handler = 1091;
              r1[4] = r5;
              r22 = r1[2];
              r22 = r22[11];
              r22 = Reflect.apply(r22, r18, [r10]);
              r1[4] = r20;
              r22 = r1[2];
              r22 = r22[12];
              r22.current = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 318:
              handler = 1091;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 327:
              handler = 1091;
              r24 = r1[1];
              r22 = r1[2];
              r23 = r1[3];
              r6 = r23;
              r1[4] = r4;
              r24[3] = r23;
              r25 = r22[9];
              r23 = make38361(r24);
              r23 = Reflect.apply(r25, r18, [r23]);
              r23 = r22[13];
              r25 = r22.p;
              r26 = r25[0];
              r25 = r25[1];
              r25 = r25[19];
              r25 = Reflect.apply(r26, r18, [r25]);
              r25 = r25.errMsg;
              r24 = r24[3];
              r22 = r22[3];
              r22 = Reflect.apply(r25, r18, [r24, r22]);
              r22 = Reflect.apply(r23, r18, [r22]);
            case 414:
              handler = 1091;
              r1[4] = r5;
              r22 = r1[2];
              r22 = r22[11];
              r22 = Reflect.apply(r22, r18, [r10]);
              r1[4] = r20;
              r22 = r1[2];
              r22 = r22[12];
              r22.current = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 468:
              handler = 1091;
              r23 = r1[2];
              r22 = r1[3];
              r6 = r22;
              r1[4] = r5;
              r23 = r23[11];
              r23 = Reflect.apply(r23, r18, [r10]);
              throw r22;
            case 494:
              handler = 1091;
              if (r3 === r5) { block = 705; continue; }
              if (r3 === r4) { block = 668; continue; }
              r22 = r1[1];
              r22[2] = r0;
              r23 = r22[2];
              if (r23) { block = 560; continue; }
              r1[4] = r20;
              r23 = r1[2];
              r23 = r23[12];
              r23.current = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 560:
              handler = 1091;
              r23 = r1[2];
              r25 = r23[11];
              r24 = r22[0];
              r24 = r24.id;
              r24 = Reflect.apply(r25, r18, [r24]);
              r24 = r23[13];
              r24 = Reflect.apply(r24, r18, [r10]);
              r23 = r23[9];
              r22 = make38360(r22);
              r22 = Reflect.apply(r23, r18, [r22]);
              r22 = r1[1];
              r23 = r1[2];
              r1[4] = r7;
              r24 = r23[0];
              r23 = r24.deleteChannel;
              r22 = r22[0];
              r22 = r22.id;
              r23 = Reflect.apply(r23, r24, [r22]);
              r1[5] = r9;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 668:
              handler = 1091;
              r1[4] = r20;
              r22 = r1[2];
              r22 = r22[12];
              r22.current = r11;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 705:
              handler = 1091;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 714:
              handler = 1091;
              r23 = r1[2];
              r22 = r1[3];
              r6 = r22;
              r1[4] = r20;
              r23 = r23[12];
              r23.current = r11;
              throw r22;
            case 741:
              handler = 1091;
              if (r3 === r5) { block = 1082; continue; }
              if (r3 === r4) { block = 1063; continue; }
              r1[2] = r12;
              r23 = H.scope(null);
              r1[1] = r23;
              r27 = r1[0];
              r23[0] = r27;
              r23[1] = r18;
              r23[2] = r18;
              r22 = r12[0];
              if (!r22) { block = 1044; continue; }
              r22 = r12[12];
              r22 = r22.current;
              if (r22) { block = 1044; continue; }
              r22 = r12[12];
              r22.current = r14;
              r22 = r12[8];
              r24 = r22.status;
              if (r24 === r13) { block = 839; continue; }
              r25 = [];
              block = 845; continue;
            case 839:
              handler = 1091;
              r25 = r22.channels;
            case 845:
              handler = 1091;
              r24 = r25.findIndex;
              r22 = make38359(r23);
              r22 = Reflect.apply(r24, r25, [r22]);
              r23[1] = r22;
              r1[4] = r5;
              r23 = r12[4];
              r22 = {title: null, message: null, confirmText: null, destructive: true};
              r24 = r12[3];
              r24 = Reflect.apply(r24, r18, [r15]);
              r22.title = r24;
              r24 = r27.baseUrl;
              r26 = r12[3];
              if (r24) { block = 946; continue; }
              r24 = {name: null, count: null};
              r25 = r27.name;
              r24.name = r25;
              r25 = r27.models;
              r25 = r25.length;
              r24.count = r25;
              r24 = Reflect.apply(r26, r18, [r16, r24]);
              block = 995; continue;
            case 946:
              handler = 1091;
              r25 = {name: null, url: null, count: null};
              r28 = r27.name;
              r25.name = r28;
              r28 = r27.baseUrl;
              r25.url = r28;
              r27 = r27.models;
              r27 = r27.length;
              r25.count = r27;
              r24 = Reflect.apply(r26, r18, [r17, r25]);
            case 995:
              handler = 1091;
              r22.message = r24;
              r24 = r12[3];
              r24 = Reflect.apply(r24, r18, [r19]);
              r22.confirmText = r24;
              r23 = Reflect.apply(r23, r18, [r22]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1044:
              handler = 1091;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 1063:
              handler = 1091;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1082:
              handler = 1091;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1091:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[3] = r22;
              r22 = r1[4];
              if (r20 === r22) { block = 1143; continue; }
              if (r5 === r22) { block = 1134; continue; }
              if (r4 === r22) { block = 1125; continue; }
              r1[5] = r21;
              block = 87; continue;
            case 1125:
              handler = -1;
              r1[5] = r7;
              block = 87; continue;
            case 1134:
              handler = -1;
              r1[5] = r5;
              block = 87; continue;
            case 1143:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1152:
              handler = -1;
              if (r3 === r5) { block = 1184; continue; }
              if (r3 === r4) { block = 1172; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1172:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1184:
              handler = -1;
              throw r0;
            case 1186:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r30 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r30);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36839
  function make36839(env) {
    return H.capture(function fn36839(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r2 = r0.status;
      r1 = "ready";
      if (!(r2 === r1)) {
        r0 = {status: "loading"};
      }
      return r0;
    }, env);
  }

  // F36840 · call
  function make36840(env) {
    return H.capture(function call(arg1) {
      const value = env[0];
      const get_channels = value.channels;
      return Reflect.apply(get_channels, value, [arg1]);
    }, env);
  }

  // F36841 · onCached
  function make36841(env) {
    return H.capture(function onCached(arg1) {
      const value = env[9];
      const value2 = {status: "ready", channels: null};
      value2.channels = arg1;
      return value(value2);
    }, env);
  }

  // F36842
  function make36842(env) {
    return H.capture(function fn36842(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r2 = r0.status;
      r1 = "ready";
      if (!(r2 === r1)) {
        r2 = env;
        r1 = {status: "unavailable", messageKey: null};
        r2 = r2[11];
        r1.messageKey = r2;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F36843 · ?anon_0_
  function make36843(env) {
    return H.capture(function fn36843() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 990; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 4;
              r15 = 0;
              r14 = "";
              r13 = void 0;
              r12 = true;
              r11 = env.p;
              r10 = false;
              r9 = "models.channel.err.noModels";
              r8 = null;
              if (r17 === r7) { block = 956; continue; }
            case 66:
              handler = 895;
              r2 = r4;
              r1[8] = r4;
              r17 = r1[7];
              if (r15 === r17) { block = 634; continue; }
              if (r5 === r17) { block = 608; continue; }
              if (r4 === r17) { block = 499; continue; }
              if (r7 === r17) { block = 122; continue; }
              r17 = r1[5];
              r6 = r17;
              r1[6] = r4;
              r18 = r1[0];
              H.close(r18, true);
              throw r17;
            case 122:
              handler = 895;
              if (r3 === r5) { block = 490; continue; }
              if (r3 === r4) { block = 454; continue; }
              r17 = r1[3];
              r17[0] = r0;
              r17 = r17[0];
              r17 = r17.baseUrl;
              if (!r17) { block = 216; continue; }
              r18 = r1[3];
              r17 = r1[4];
              r18 = r18[0];
              r18 = r18.baseUrl;
              r19 = r17[8];
              r17 = r19.trim;
              r17 = Reflect.apply(r17, r19, []);
              if (r18 === r17) { block = 216; continue; }
              r17 = r1[3];
              r18 = r1[4];
              r18 = r18[9];
              r17 = r17[0];
              r17 = r17.baseUrl;
              r17 = Reflect.apply(r18, r13, [r17]);
            case 216:
              handler = 895;
              r17 = r1[3];
              r18 = r17[0];
              r20 = r18.models;
              r19 = r20.map;
              r18 = r17.p;
              r18 = make38362(r18);
              r18 = Reflect.apply(r19, r20, [r18]);
              r17[1] = r18;
              r18 = {};
              r17[2] = r18;
              r17 = r17[1];
              r1[1] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[1] = r18;
              r1[0] = r17;
            case 281:
              handler = 895;
              r18 = r1[1];
              r17 = r1[0];
              step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
              r1[0] = r17;
              if (r17 === r13) { block = 373; continue; }
              r17 = r1[3];
              r20 = r1[4];
              r1[6] = r7;
              r17[3] = r18;
              r19 = r17[2];
              r18 = r17[3];
              r18 = r18.id;
              r20 = r20[13];
              r17 = r17[3];
              r17 = r17.id;
              r17 = r20[r17];
              r1[2] = r17;
              if (!(r17 == r8)) { block = 359; continue; }
              r1[2] = r12;
            case 359:
              handler = 895;
              r17 = r1[2];
              r19[r18] = r17;
              r1[6] = r4;
              block = 281; continue;
            case 373:
              handler = 895;
              r17 = r1[3];
              r18 = r1[4];
              r20 = r18[12];
              r19 = r17[1];
              r19 = Reflect.apply(r20, r13, [r19]);
              r19 = r18[14];
              r18 = r17[2];
              r18 = Reflect.apply(r19, r13, [r18]);
              r17 = r17[0];
              r17 = r17.models;
              r17 = r17.length;
              if (!(r17 === r15)) { block = 448; continue; }
              r17 = r1[4];
              r18 = r17[21];
              r17 = r17[4];
              r17 = Reflect.apply(r17, r13, [r9]);
              r17 = Reflect.apply(r18, r13, [r17]);
            case 448:
              handler = 895;
              r1[6] = r5;
              block = 572; continue;
            case 454:
              handler = 895;
              r1[6] = r15;
              r17 = r1[4];
              r17 = r17[18];
              r17 = Reflect.apply(r17, r13, [r10]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 490:
              handler = 895;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 499:
              handler = 895;
              r19 = r1[3];
              r17 = r1[4];
              r18 = r1[5];
              r6 = r18;
              r1[6] = r5;
              r19[4] = r18;
              r18 = r17[21];
              r20 = r17.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[19];
              r20 = Reflect.apply(r21, r13, [r20]);
              r20 = r20.errMsg;
              r19 = r19[4];
              r17 = r17[4];
              r17 = Reflect.apply(r20, r13, [r19, r17]);
              r17 = Reflect.apply(r18, r13, [r17]);
            case 572:
              handler = 895;
              r1[6] = r15;
              r17 = r1[4];
              r17 = r17[18];
              r17 = Reflect.apply(r17, r13, [r10]);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 608:
              handler = 895;
              r18 = r1[4];
              r17 = r1[5];
              r6 = r17;
              r1[6] = r15;
              r18 = r18[18];
              r18 = Reflect.apply(r18, r13, [r10]);
              throw r17;
            case 634:
              handler = 895;
              if (r3 === r5) { block = 886; continue; }
              if (r3 === r4) { block = 867; continue; }
              r1[4] = r11;
              r17 = H.scope(r11);
              r1[3] = r17;
              r17[0] = r13;
              r17[1] = r13;
              r17[2] = r13;
              r17[3] = r13;
              r19 = r11[0];
              if (!r19) { block = 848; continue; }
              r17 = r11[17];
              if (r17) { block = 848; continue; }
              r17 = r11[21];
              r17 = Reflect.apply(r17, r13, [r14]);
              r17 = r11[18];
              r17 = Reflect.apply(r17, r13, [r12]);
              r1[6] = r4;
              r18 = r19.discoverChannelModels;
              r21 = r11[1];
              if (r21) { block = 738; continue; }
              r20 = {};
              block = 756; continue;
            case 738:
              handler = 895;
              r17 = {id: null};
              r21 = r21.id;
              r17.id = r21;
              r20 = r17;
            case 756:
              handler = 895;
              r17 = {};
              r23 = r17;
              r22 = r20;
              r20 = H.spread(r23, r22);
              r20 = r11[6];
              H.own(r17, "protocol", r20);
              r21 = r11[8];
              r20 = r21.trim;
              r20 = Reflect.apply(r20, r21, []);
              H.own(r17, "baseUrl", r20);
              r21 = r11[10];
              r20 = r21.trim;
              r20 = Reflect.apply(r20, r21, []);
              H.own(r17, "apiKey", r20);
              r18 = Reflect.apply(r18, r19, [r17]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 848:
              handler = 895;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 867:
              handler = 895;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 886:
              handler = 895;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 895:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[5] = r17;
              r17 = r1[6];
              if (r15 === r17) { block = 947; continue; }
              if (r5 === r17) { block = 938; continue; }
              if (r4 === r17) { block = 929; continue; }
              r1[7] = r16;
              block = 66; continue;
            case 929:
              handler = -1;
              r1[7] = r4;
              block = 66; continue;
            case 938:
              handler = -1;
              r1[7] = r5;
              block = 66; continue;
            case 947:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 956:
              handler = -1;
              if (r3 === r5) { block = 988; continue; }
              if (r3 === r4) { block = 976; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 976:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 988:
              handler = -1;
              throw r0;
            case 990:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F36844 · ?anon_0_
  function make36844(env) {
    return H.capture(function fn36844() {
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1038; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = "models.channel.err.models";
              r16 = void 0;
              r15 = "";
              r14 = true;
              r13 = "models.channel.err.apiKey";
              r12 = "models.channel.err.baseUrl";
              r11 = "models.channel.err.name";
              r10 = env.p;
              r9 = false;
              r8 = "channels";
              if (r19 === r7) { block = 1004; continue; }
            case 77:
              handler = 956;
              r2 = r4;
              r1[5] = r4;
              r19 = r1[4];
              if (r18 === r19) { block = 461; continue; }
              if (r5 === r19) { block = 425; continue; }
              if (r4 === r19) { block = 306; continue; }
              if (r3 === r5) { block = 297; continue; }
              if (r3 === r4) { block = 251; continue; }
              r19 = r1[1];
              r20 = r19.p;
              r22 = r20[0];
              r21 = r20[1];
              r21 = r21[18];
              r21 = Reflect.apply(r22, r16, [r21]);
              r22 = r21.dropModelCatalogCache;
              r21 = r19[0];
              r21 = r21.session;
              r21 = Reflect.apply(r22, r16, [r21]);
              r22 = r20[0];
              r21 = r20[1];
              r21 = r21[15];
              r21 = Reflect.apply(r22, r16, [r21]);
              r21 = r21.forgetCatalog;
              r22 = r20[0];
              r20 = r20[1];
              r20 = r20[16];
              r20 = Reflect.apply(r22, r16, [r20]);
              r22 = r20.catalogIdentity;
              r20 = r19[0];
              r20 = r20.session;
              r20 = Reflect.apply(r22, r16, [r20]);
              r20 = Reflect.apply(r21, r16, [r20, r8]);
              r19 = r19[2];
              r19 = Reflect.apply(r19, r16, []);
              r1[3] = r5;
              block = 379; continue;
            case 251:
              handler = 956;
              r1[3] = r18;
              r19 = r1[1];
              r20 = r19[20];
              r20.current = r9;
              r19 = r19[19];
              r19 = Reflect.apply(r19, r16, [r9]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 297:
              handler = 956;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 306:
              handler = 956;
              r21 = r1[0];
              r19 = r1[1];
              r20 = r1[2];
              r6 = r20;
              r1[3] = r5;
              r21[0] = r20;
              r20 = r19[21];
              r22 = r19.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[19];
              r22 = Reflect.apply(r23, r16, [r22]);
              r22 = r22.errMsg;
              r21 = r21[0];
              r19 = r19[4];
              r19 = Reflect.apply(r22, r16, [r21, r19]);
              r19 = Reflect.apply(r20, r16, [r19]);
            case 379:
              handler = 956;
              r1[3] = r18;
              r19 = r1[1];
              r20 = r19[20];
              r20.current = r9;
              r19 = r19[19];
              r19 = Reflect.apply(r19, r16, [r9]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 425:
              handler = 956;
              r20 = r1[1];
              r19 = r1[2];
              r6 = r19;
              r1[3] = r18;
              r21 = r20[20];
              r21.current = r9;
              r20 = r20[19];
              r20 = Reflect.apply(r20, r16, [r9]);
              throw r19;
            case 461:
              handler = 956;
              if (r3 === r5) { block = 947; continue; }
              if (r3 === r4) { block = 928; continue; }
              r1[1] = r10;
              r19 = H.scope(null);
              r1[0] = r19;
              r19 = r10[0];
              if (!r19) { block = 909; continue; }
              r19 = r10[20];
              r19 = r19.current;
              if (r19) { block = 909; continue; }
              r25 = r10[5];
              r19 = r25.trim;
              r19 = Reflect.apply(r19, r25, []);
              if (r19) { block = 567; continue; }
              r20 = r10[21];
              r19 = r10[4];
              r19 = Reflect.apply(r19, r16, [r11]);
              r19 = Reflect.apply(r20, r16, [r19]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 567:
              handler = 956;
              r24 = r10[8];
              r19 = r24.trim;
              r19 = Reflect.apply(r19, r24, []);
              if (r19) { block = 620; continue; }
              r20 = r10[21];
              r19 = r10[4];
              r19 = Reflect.apply(r19, r16, [r12]);
              r19 = Reflect.apply(r20, r16, [r19]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 620:
              handler = 956;
              r26 = r10[1];
              if (r26) { block = 680; continue; }
              r20 = r10[10];
              r19 = r20.trim;
              r19 = Reflect.apply(r19, r20, []);
              if (r19) { block = 680; continue; }
              r20 = r10[21];
              r19 = r10[4];
              r19 = Reflect.apply(r19, r16, [r13]);
              r19 = Reflect.apply(r20, r16, [r19]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 680:
              handler = 956;
              r22 = r10[22];
              r19 = r22.length;
              if (r19 === r18) { block = 872; continue; }
              r19 = r10[21];
              r19 = Reflect.apply(r19, r16, [r15]);
              r19 = r10[20];
              r19.current = r14;
              r19 = r10[19];
              r19 = Reflect.apply(r19, r16, [r14]);
              r1[3] = r4;
              r21 = r10[0];
              r20 = r21.saveChannel;
              if (r26) { block = 745; continue; }
              r23 = {};
              block = 763; continue;
            case 745:
              handler = 956;
              r19 = {id: null};
              r26 = r26.id;
              r19.id = r26;
              r23 = r19;
            case 763:
              handler = 956;
              r19 = {};
              r28 = r19;
              r27 = r23;
              r23 = H.spread(r28, r27);
              r23 = r25.trim;
              r23 = Reflect.apply(r23, r25, []);
              H.own(r19, "name", r23);
              r23 = r10[6];
              H.own(r19, "protocol", r23);
              r23 = r24.trim;
              r23 = Reflect.apply(r23, r24, []);
              H.own(r19, "baseUrl", r23);
              r24 = r10[10];
              r23 = r24.trim;
              r23 = Reflect.apply(r23, r24, []);
              H.own(r19, "apiKey", r23);
              H.own(r19, "models", r22);
              r20 = Reflect.apply(r20, r21, [r19]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 872:
              handler = 956;
              r20 = r10[21];
              r19 = r10[4];
              r19 = Reflect.apply(r19, r16, [r17]);
              r19 = Reflect.apply(r20, r16, [r19]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 909:
              handler = 956;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 928:
              handler = 956;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 947:
              handler = 956;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 956:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[2] = r19;
              r19 = r1[3];
              if (r18 === r19) { block = 995; continue; }
              if (r5 === r19) { block = 986; continue; }
              r1[4] = r4;
              block = 77; continue;
            case 986:
              handler = -1;
              r1[4] = r5;
              block = 77; continue;
            case 995:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1004:
              handler = -1;
              if (r3 === r5) { block = 1036; continue; }
              if (r3 === r4) { block = 1024; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1024:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1036:
              handler = -1;
              throw r0;
            case 1038:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F36845
  function make36845(env) {
    return H.capture(function fn36845(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const get_id = value2.id;
      const get_id2 = value2.id;
      const value3 = arg1[get_id2];
      const value4 = !value3;
      H.own(value, get_id, value4, true);
      return value;
    }, env);
  }

  // F38359
  function make38359(env) {
    return H.capture(function fn38359(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_id2 = value.id;
      return get_id === get_id2;
    }, env);
  }

  // F38360
  function make38360(env) {
    return H.capture(function fn38360(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = r3.status;
      r1 = "ready";
      r0 = r3;
      if (!(!(r2 === r1))) {
        r2 = env;
        r1 = {status: "ready", channels: null};
        r4 = r3.channels;
        r3 = r4.filter;
        r2 = make38935(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
        r1.channels = r2;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F38361
  function make38361(env) {
    return H.capture(function fn38361(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = arg1;
      r3 = r1.status;
      r2 = "ready";
      if (!(!(r3 === r2))) {
        r2 = env;
        r5 = r1.channels;
        r4 = r5.some;
        r3 = make38936(r2);
        r3 = Reflect.apply(r4, r5, [r3]);
        if (!(r3)) {
          r4 = r1.channels;
          r3 = r4.slice;
          r3 = Reflect.apply(r3, r4, []);
          r5 = r3.splice;
          r8 = r2[1];
          r0 = 0;
          if (!(r8 < r0)) {
            r4 = globalThis;
            r7 = H.globalValue("Math");
            r6 = r7.min;
            r4 = r3.length;
            r4 = Reflect.apply(r6, r7, [r8, r4]);
          } else {
            r4 = r3.length;
          }
          r2 = r2[0];
          r2 = Reflect.apply(r5, r3, [r4, r0, r2]);
          r2 = {status: "ready", channels: null};
          r2.channels = r3;
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F38362
  function make38362(env) {
    return H.capture(function fn38362(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r0 = H.scope(null);
      r3 = arg1;
      r0[0] = r3;
      r1 = env;
      r2 = r1[11];
      r1 = r2.find;
      r0 = make38937(r0);
      r2 = Reflect.apply(r1, r2, [r0]);
      r0 = r3;
      if (r2) {
        r1 = {};
        r6 = r1;
        r5 = r3;
        r4 = H.spread(r6, r5);
        r2 = r2.name;
        if (!(r2)) {
          r2 = r3.name;
        }
        H.own(r1, "name", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F38935
  function make38935(env) {
    return H.capture(function fn38935(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_id2 = value.id;
      return get_id !== get_id2;
    }, env);
  }

  // F38936
  function make38936(env) {
    return H.capture(function fn38936(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_id2 = value.id;
      return get_id === get_id2;
    }, env);
  }

  // F38937
  function make38937(env) {
    return H.capture(function fn38937(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      const get_id2 = value.id;
      return get_id === get_id2;
    }, env);
  }

  return make1834(void 0);
};
