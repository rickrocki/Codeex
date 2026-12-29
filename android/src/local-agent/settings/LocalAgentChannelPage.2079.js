// Metro 2079 · LocalAgentChannelPage
module.exports = function(H) {
  // F2080
  function make2080(env) {
    return H.capture(function module2079(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[13] = make14615(void 0);
      scope[14] = make14616(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make14617(scope);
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
      const value27 = dependencies[0];
      const imported18 = metroRequire(value27);
      const get_default9 = imported18.default;
      const value28 = dependencies[11];
      const imported19 = metroRequire(value28);
      const value29 = Reflect.apply(get_default9, imported18, [imported19]);
      scope[11] = value29;
      const value30 = dependencies[12];
      const imported20 = metroRequire(value30);
      scope[12] = imported20;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value31 = {fieldLabel: null, keyField: null, hintText: null, baseUrlHead: null, baseUrlLabel: null, providerRow: null, providerText: null, providerName: null, providerSub: null, urlBox: null, urlInput: null, endpointChip: null, endpointChipText: null, requestLine: null, selectRow: null, selectLabel: null, selectValue: null, menuRow: null, menuText: null, menuPath: null, sectionHead: null, sectionTitleRow: null, sectionTitle: null, sectionCount: null, card: null, separator: null, modelRow: null, modelName: null, modelTag: null, removeButton: null, emptyBlock: null, emptyTitle: null, emptyHint: null, manualRow: null, manualInput: null, actions: null, actionPrimary: null, actionSecondary: null};
      const value32 = {fontSize: 13, marginBottom: 6, marginTop: 12};
      value31.fieldLabel = value32;
      const value33 = {borderRadius: 10, borderCurve: "continuous", paddingHorizontal: 12, paddingVertical: 11, fontSize: 15};
      value31.keyField = value33;
      const value34 = {marginTop: 10, marginBottom: 2, paddingHorizontal: 2, fontSize: 12, lineHeight: 18};
      value31.hintText = value34;
      const value35 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 12, marginBottom: 6};
      value31.baseUrlHead = value35;
      const value36 = {fontSize: 13};
      value31.baseUrlLabel = value36;
      const value37 = {flexDirection: "row", alignItems: "center", gap: 10, marginTop: 4, paddingHorizontal: 12, paddingVertical: 10, borderWidth: 1, borderRadius: 10, borderCurve: "continuous"};
      value31.providerRow = value37;
      const value38 = {flex: 1, minWidth: 0};
      value31.providerText = value38;
      const value39 = {fontSize: 15, lineHeight: 21};
      value31.providerName = value39;
      const value40 = {fontSize: 12, lineHeight: 16, marginTop: 1};
      value31.providerSub = value40;
      const value41 = {flexDirection: "row", alignItems: "center", gap: 8, borderRadius: 10, borderCurve: "continuous", paddingLeft: 12, paddingRight: 6};
      value31.urlBox = value41;
      const value42 = {flex: 1, minWidth: 0, fontSize: 15, paddingVertical: 11};
      value31.urlInput = value42;
      const value43 = {flexDirection: "row", alignItems: "center", gap: 3, maxWidth: 152, borderWidth: 1, borderRadius: 8, borderCurve: "continuous", paddingHorizontal: 8, paddingVertical: 6};
      value31.endpointChip = value43;
      const value44 = {flexShrink: 1, minWidth: 0, fontSize: 12, fontWeight: "500"};
      value31.endpointChipText = value44;
      const value45 = {marginTop: 6, paddingHorizontal: 2, fontSize: 12, lineHeight: 16};
      value31.requestLine = value45;
      const value46 = {flexDirection: "row", alignItems: "center", gap: 6, marginTop: 12};
      value31.selectRow = value46;
      const value47 = {fontSize: 13};
      value31.selectLabel = value47;
      const value48 = {flexShrink: 1, minWidth: 0, fontSize: 13, fontWeight: "500"};
      value31.selectValue = value48;
      const value49 = {flexDirection: "row", alignItems: "center", gap: 8};
      value31.menuRow = value49;
      const value50 = {flex: 1, minWidth: 0};
      value31.menuText = value50;
      const value51 = {fontSize: 11, lineHeight: 15, marginTop: 1};
      value31.menuPath = value51;
      const value52 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 22, marginBottom: 8};
      value31.sectionHead = value52;
      const value53 = {flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 2};
      value31.sectionTitleRow = value53;
      const value54 = {fontSize: 13, fontWeight: "600"};
      value31.sectionTitle = value54;
      const value55 = {fontSize: 12, lineHeight: 16};
      value31.sectionCount = value55;
      const value56 = {width: "100%", borderRadius: 16, borderCurve: "continuous", paddingHorizontal: 16, paddingVertical: 4, overflow: "hidden"};
      value31.card = value56;
      const value57 = {height: null};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value57.height = get_hairlineWidth;
      value31.separator = value57;
      const value58 = {minHeight: 48, flexDirection: "row", alignItems: "center", gap: 10};
      value31.modelRow = value58;
      const value59 = {flex: 1, minWidth: 0, fontSize: 15, lineHeight: 21};
      value31.modelName = value59;
      const value60 = {fontSize: 11, lineHeight: 15, paddingHorizontal: 6, borderRadius: 6, borderCurve: "continuous"};
      value31.modelTag = value60;
      const value61 = {width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center"};
      value31.removeButton = value61;
      const value62 = {alignItems: "center", gap: 5, borderRadius: 12, borderCurve: "continuous", paddingVertical: 18, paddingHorizontal: 12, marginVertical: 8};
      value31.emptyBlock = value62;
      const value63 = {fontSize: 14, fontWeight: "600"};
      value31.emptyTitle = value63;
      const value64 = {fontSize: 12, lineHeight: 18, textAlign: "center"};
      value31.emptyHint = value64;
      const value65 = {flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 10};
      value31.manualRow = value65;
      const value66 = {flex: 1, minWidth: 0, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 9, fontSize: 14};
      value31.manualInput = value66;
      const value67 = {flexDirection: "row", gap: 10, marginTop: 26};
      value31.actions = value67;
      const value68 = {flex: 2};
      value31.actionPrimary = value68;
      const value69 = {flex: 1};
      value31.actionSecondary = value69;
      const value70 = Reflect.apply(get_create, get_StyleSheet, [value31]);
      scope[15] = value70;
      return void 0;
    }, env);
  }

  // F14615 · providerLines
  function make14615(env) {
    return H.capture(function providerLines(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = void 0;
              r5 = void 0;
              r0 = globalThis;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r10 = r1;
              r0 = Reflect.construct(r0, []);
              r3 = H.isObject(r0) ? r0 : r1;
              r0 = [];
              r1 = arg1;
              r6 = r1.endpoints;
              r1 = r6;
              r2 = H.begin(r1);
            case 46:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 128; continue; }
              handler = 121;
              r5 = r6;
              r7 = r3.has;
              r6 = r6.labelKey;
              r6 = Reflect.apply(r7, r3, [r6]);
              if (r6) { block = 119; continue; }
              r8 = r3.add;
              r6 = r5;
              r7 = r6.labelKey;
              r7 = Reflect.apply(r8, r3, [r7]);
              r7 = r0.push;
              r6 = r6.labelKey;
              r6 = Reflect.apply(r7, r0, [r6]);
              block = 46; continue;
            case 119:
              handler = 121;
              block = 46; continue;
            case 121:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 128:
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

  // F14616 · providerProtocolsOfLine
  function make14616(env) {
    return H.capture(function providerProtocolsOfLine(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg2;
              r4 = void 0;
              r6 = void 0;
              r0 = globalThis;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r11 = r1;
              r0 = Reflect.construct(r0, []);
              r3 = H.isObject(r0) ? r0 : r1;
              r0 = [];
              r1 = arg1;
              r7 = r1.endpoints;
              r1 = r7;
              r2 = H.begin(r1);
            case 49:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r8 = r2;
              if (r8 === r4) { block = 144; continue; }
              handler = 137;
              r6 = r7;
              r7 = r7.labelKey;
              if (!(r7 === r5)) { block = 135; continue; }
              r8 = r3.has;
              r7 = r6;
              r7 = r7.protocol;
              r7 = Reflect.apply(r8, r3, [r7]);
              if (r7) { block = 135; continue; }
              r9 = r3.add;
              r7 = r6;
              r8 = r7.protocol;
              r8 = Reflect.apply(r9, r3, [r8]);
              r8 = r0.push;
              r7 = r7.protocol;
              r7 = Reflect.apply(r8, r0, [r7]);
              block = 49; continue;
            case 135:
              handler = 137;
              block = 49; continue;
            case 137:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 144:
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

  // F14617 · LocalAgentChannelPage
  function make14617(env) {
    return H.capture(function LocalAgentChannelPage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r16 = H.scope(env);
            r10 = arg1;
            r9 = r10.channelId;
            r16[0] = r9;
            r18 = r10.onBack;
            r16[1] = r18;
            r17 = r10.registerLeave;
            r11 = r10.onOpenProvider;
            r16[2] = r11;
            r11 = r10.pickedProvider;
            r16[3] = r11;
            r12 = r10.onProviderPickConsumed;
            r16[4] = r12;
            r10 = r10.onOpenModels;
            r16[5] = r10;
            r2 = void 0;
            r16[6] = r2;
            r16[7] = r2;
            r16[8] = r2;
            r16[9] = r2;
            r16[10] = r2;
            r16[11] = r2;
            r16[12] = r2;
            r16[13] = r2;
            r16[14] = r2;
            r16[15] = r2;
            r16[16] = r2;
            r16[17] = r2;
            r16[18] = r2;
            r16[19] = r2;
            r16[20] = r2;
            r16[21] = r2;
            r16[22] = r2;
            r16[23] = r2;
            r16[24] = r2;
            r16[25] = r2;
            r16[26] = r2;
            r16[27] = r2;
            r16[28] = r2;
            r16[29] = r2;
            r16[30] = r2;
            r16[31] = r2;
            r16[32] = r2;
            r16[33] = r2;
            r16[34] = r2;
            r16[35] = r2;
            r16[36] = r2;
            r16[37] = r2;
            r16[38] = r2;
            r16[39] = r2;
            r16[40] = r2;
            r16[41] = r2;
            r16[42] = r2;
            r16[43] = r2;
            r16[44] = r2;
            r16[45] = r2;
            r16[46] = r2;
            r16[47] = r2;
            r36 = r13[0];
            r31 = r13[1];
            r10 = r31[13];
            r10 = Reflect.apply(r36, r2, [r10]);
            r10 = r10.useT;
            r34 = Reflect.apply(r10, r2, []);
            r16[6] = r34;
            r10 = r31[14];
            r10 = Reflect.apply(r36, r2, [r10]);
            r10 = r10.useTheme;
            r10 = Reflect.apply(r10, r2, []);
            r38 = r10.colors;
            r16[7] = r38;
            r10 = r31[15];
            r10 = Reflect.apply(r36, r2, [r10]);
            r10 = r10.useLocalAgentConfig;
            r12 = Reflect.apply(r10, r2, []);
            r16[8] = r12;
            r10 = r31[16];
            r10 = Reflect.apply(r36, r2, [r10]);
            r10 = r10.useDialog;
            r10 = Reflect.apply(r10, r2, []);
            r10 = r10.confirm;
            r16[9] = r10;
            r10 = r13[3];
            r14 = r10.useMemo;
            r15 = r12.channels;
            r12 = [];
            r12[0] = r15;
            r12[1] = r9;
            r9 = make25332(r16);
            r30 = Reflect.apply(r14, r2, [r9, r12]);
            r16[10] = r30;
            r12 = r10.useState;
            r9 = make25333(r16);
            r12 = Reflect.apply(r12, r2, [r9]);
            r14 = r12;
            r9 = H.begin(r14);
            r12 = r14;
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r15 = r9;
            r3 = r15 === r2;
            r39 = void 0;
            if (r3) { block = 439; continue; }
            r39 = r12;
          case 439:
            r16[11] = r39;
            r12 = void 0;
            if (r3) { block = 473; continue; }
            step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
            r15 = r9;
            r6 = r15 === r2;
            r12 = void 0;
            r3 = r6;
            if (r6) { block = 473; continue; }
            r12 = r14;
            r3 = r6;
          case 473:
            r16[12] = r12;
            if (r3) { block = 483; continue; }
            H.close(r9, false);
          case 483:
            r9 = r10.useState;
            r6 = null;
            r12 = Reflect.apply(r9, r2, [r6]);
            r14 = r12;
            r9 = H.begin(r14);
            r12 = r14;
            step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
            r15 = r9;
            r3 = r15 === r2;
            r40 = void 0;
            if (r3) { block = 523; continue; }
            r40 = r12;
          case 523:
            r12 = void 0;
            if (r3) { block = 553; continue; }
            step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
            r15 = r9;
            r4 = r15 === r2;
            r12 = void 0;
            r3 = r4;
            if (r4) { block = 553; continue; }
            r12 = r14;
            r3 = r4;
          case 553:
            r16[13] = r12;
            if (r3) { block = 563; continue; }
            H.close(r9, false);
          case 563:
            r9 = r10.useState;
            r5 = false;
            r9 = Reflect.apply(r9, r2, [r5]);
            r15 = r9;
            r12 = H.begin(r15);
            r9 = r15;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r9 = r12;
            r3 = r9 === r2;
            r9 = void 0;
            if (r3) { block = 603; continue; }
            r9 = r14;
          case 603:
            r14 = void 0;
            if (r3) { block = 633; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r19 = r12;
            r4 = r19 === r2;
            r14 = void 0;
            r3 = r4;
            if (r4) { block = 633; continue; }
            r14 = r15;
            r3 = r4;
          case 633:
            r16[14] = r14;
            if (r3) { block = 643; continue; }
            H.close(r12, false);
          case 643:
            r12 = r10.useState;
            r61 = "";
            r14 = Reflect.apply(r12, r2, [r61]);
            r15 = r14;
            r12 = H.begin(r15);
            r14 = r15;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r19 = r12;
            r3 = r19 === r2;
            r35 = void 0;
            if (r3) { block = 685; continue; }
            r35 = r14;
          case 685:
            r14 = void 0;
            if (r3) { block = 715; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r19 = r12;
            r4 = r19 === r2;
            r14 = void 0;
            r3 = r4;
            if (r4) { block = 715; continue; }
            r14 = r15;
            r3 = r4;
          case 715:
            r16[15] = r14;
            if (r3) { block = 725; continue; }
            H.close(r12, false);
          case 725:
            r12 = r10.useState;
            r14 = Reflect.apply(r12, r2, [r6]);
            r15 = r14;
            r12 = H.begin(r15);
            r14 = r15;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r19 = r12;
            r3 = r19 === r2;
            r43 = void 0;
            if (r3) { block = 763; continue; }
            r43 = r14;
          case 763:
            r14 = void 0;
            if (r3) { block = 793; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r19 = r12;
            r4 = r19 === r2;
            r14 = void 0;
            r3 = r4;
            if (r4) { block = 793; continue; }
            r14 = r15;
            r3 = r4;
          case 793:
            r16[16] = r14;
            if (r3) { block = 803; continue; }
            H.close(r12, false);
          case 803:
            r14 = r10.default;
            r12 = r14.useRef;
            r12 = Reflect.apply(r12, r14, [r6]);
            r16[17] = r12;
            r15 = r10.useEffect;
            r14 = [];
            r12 = make25334(r16);
            r12 = Reflect.apply(r15, r2, [r12, r14]);
            r12 = r10.useState;
            r14 = Reflect.apply(r12, r2, [r61]);
            r15 = r14;
            r12 = H.begin(r15);
            r14 = r15;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r19 = r12;
            r3 = r19 === r2;
            r53 = void 0;
            if (r3) { block = 880; continue; }
            r53 = r14;
          case 880:
            r16[18] = r53;
            r14 = void 0;
            if (r3) { block = 914; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r19 = r12;
            r4 = r19 === r2;
            r14 = void 0;
            r3 = r4;
            if (r4) { block = 914; continue; }
            r14 = r15;
            r3 = r4;
          case 914:
            r16[19] = r14;
            if (r3) { block = 924; continue; }
            H.close(r12, false);
          case 924:
            r12 = r10.useState;
            r14 = Reflect.apply(r12, r2, [r5]);
            r15 = r14;
            r12 = H.begin(r15);
            r14 = r15;
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r19 = r12;
            r3 = r19 === r2;
            r21 = void 0;
            if (r3) { block = 962; continue; }
            r21 = r14;
          case 962:
            r16[20] = r21;
            r14 = void 0;
            if (r3) { block = 996; continue; }
            step = H.next(r12); if (step) { r15 = step.value; } else { r12 = r15 = void 0; };
            r19 = r12;
            r4 = r19 === r2;
            r14 = void 0;
            r3 = r4;
            if (r4) { block = 996; continue; }
            r14 = r15;
            r3 = r4;
          case 996:
            r16[21] = r14;
            if (r3) { block = 1006; continue; }
            H.close(r12, false);
          case 1006:
            r14 = r10.default;
            r12 = r14.useRef;
            r12 = Reflect.apply(r12, r14, [r5]);
            r16[22] = r12;
            r15 = r10.useEffect;
            r14 = [];
            r14[0] = r30;
            r12 = make25335(r16);
            r12 = Reflect.apply(r15, r2, [r12, r14]);
            r14 = r39.name;
            if (r30) { block = 1114; continue; }
            r12 = r14;
            if (r12) { block = 1068; continue; }
            r12 = r39.baseUrl;
          case 1068:
            if (r12) { block = 1077; continue; }
            r12 = r39.apiKey;
          case 1077:
            if (r12) { block = 1091; continue; }
            r15 = r39.models;
            r12 = r15.length;
          case 1091:
            if (r12) { block = 1103; continue; }
            r15 = r53.trim;
            r12 = Reflect.apply(r15, r53, []);
          case 1103:
            r3 = !r12;
            r3 = !r3;
            block = 1260; continue;
          case 1114:
            r12 = r30.name;
            r4 = r14 !== r12;
            if (r4) { block = 1140; continue; }
            r14 = r39.baseUrl;
            r12 = r30.baseUrl;
            r4 = r14 !== r12;
          case 1140:
            if (r4) { block = 1159; continue; }
            r14 = r39.apiKey;
            r12 = r30.apiKey;
            r4 = r14 !== r12;
          case 1159:
            if (r4) { block = 1204; continue; }
            r14 = r39.models;
            r12 = r14.join;
            r19 = "|";
            r14 = Reflect.apply(r12, r14, [r19]);
            r15 = r30.models;
            r12 = r15.join;
            r12 = Reflect.apply(r12, r15, [r19]);
            r4 = r14 !== r12;
          case 1204:
            if (r4) { block = 1222; continue; }
            r12 = r53.trim;
            r12 = Reflect.apply(r12, r53, []);
            r7 = !r12;
            r4 = !r7;
          case 1222:
            if (r4) { block = 1257; continue; }
            r14 = r39.protocol;
            if (!(r14 == r6)) { block = 1239; continue; }
            r14 = "openai";
          case 1239:
            r12 = r30.protocol;
            if (!(r12 == r6)) { block = 1253; continue; }
            r12 = "openai";
          case 1253:
            r4 = r14 !== r12;
          case 1257:
            r3 = r4;
          case 1260:
            r14 = r39.baseUrl;
            r12 = r14.trim;
            r12 = Reflect.apply(r12, r14, []);
            r12 = r12.length;
            r0 = 0;
            r4 = r12 > r0;
            r16[23] = r4;
            r12 = r31[17];
            r12 = Reflect.apply(r36, r2, [r12]);
            r14 = r12.validChannelAddress;
            r12 = r39.baseUrl;
            r20 = Reflect.apply(r14, r2, [r12]);
            if (!r20) { block = 1320; continue; }
            r20 = r3;
          case 1320:
            r16[24] = r20;
            r16[25] = r9;
            if (!(r43 == r6)) { block = 1424; continue; }
            r12 = r53.trim;
            r12 = Reflect.apply(r12, r53, []);
            if (r12) { block = 1392; continue; }
            r12 = r39.models;
            r14 = r12[0];
            r12 = r61;
            if (!r14) { block = 1390; continue; }
            r14 = r31[15];
            r14 = Reflect.apply(r36, r2, [r14]);
            r15 = r14.stripModelGroup;
            r14 = r39.models;
            r14 = r14[0];
            r12 = Reflect.apply(r15, r2, [r14]);
          case 1390:
            block = 1421; continue;
          case 1392:
            r14 = r31[15];
            r14 = Reflect.apply(r36, r2, [r14]);
            r15 = r14.stripModelGroup;
            r14 = r53.trim;
            r14 = Reflect.apply(r14, r53, []);
            r12 = Reflect.apply(r15, r2, [r14]);
          case 1421:
            r43 = r12;
          case 1424:
            r16[26] = r43;
            r12 = make25336(r16);
            r16[27] = r12;
            r15 = r10.useMemo;
            r12 = r39.models;
            r14 = [];
            r14[0] = r12;
            r12 = r39.name;
            r14[1] = r12;
            r12 = r39.id;
            r14[2] = r12;
            r12 = make25337(r16);
            r12 = Reflect.apply(r15, r2, [r12, r14]);
            r16[28] = r12;
            r15 = r10.useCallback;
            r14 = [];
            r14[0] = r12;
            r12 = make25338(r16);
            r12 = Reflect.apply(r15, r2, [r12, r14]);
            r16[29] = r12;
            r12 = make25339(r16);
            r16[30] = r12;
            r12 = make25340(r16);
            r16[31] = r12;
            r14 = r10.useEffect;
            r12 = [];
            r12[0] = r11;
            r11 = make25341(r16);
            r11 = Reflect.apply(r14, r2, [r11, r12]);
            r11 = r31[19];
            r11 = Reflect.apply(r36, r2, [r11]);
            r12 = r11.findLocalAgentProvider;
            r11 = r39.providerId;
            r55 = Reflect.apply(r12, r2, [r11]);
            r16[32] = r55;
            if (r55) { block = 1598; continue; }
            r46 = [];
            block = 1607; continue;
          case 1598:
            r11 = r13[13];
            r46 = Reflect.apply(r11, r2, [r55]);
          case 1607:
            r7 = r55 == r6;
            r12 = void 0;
            if (r7) { block = 1637; continue; }
            r15 = r55.endpoints;
            r14 = r15.find;
            r11 = make25342(r16);
            r12 = Reflect.apply(r14, r15, [r11]);
          case 1637:
            r7 = r12 == r6;
            r58 = void 0;
            if (r7) { block = 1652; continue; }
            r58 = r12.labelKey;
          case 1652:
            if (!(r58 == r6)) { block = 1660; continue; }
            r58 = r46[0];
          case 1660:
            r16[33] = r58;
            r7 = r12 == r6;
            r11 = void 0;
            if (r7) { block = 1679; continue; }
            r11 = r12.protocol;
          case 1679:
            if (!(r11 == r6)) { block = 1710; continue; }
            r12 = void 0;
            if (!r55) { block = 1707; continue; }
            r12 = void 0;
            if (!r58) { block = 1707; continue; }
            r14 = r13[14];
            r14 = Reflect.apply(r14, r2, [r55, r58]);
            r12 = r14[0];
          case 1707:
            r11 = r12;
          case 1710:
            r45 = void 0;
            if (!r55) { block = 1767; continue; }
            r12 = r31[18];
            r12 = Reflect.apply(r36, r2, [r12]);
            r14 = r12.identifyVendor;
            r12 = {providerName: null, provider: null};
            r15 = r55.name;
            r12.providerName = r15;
            r15 = r55.id;
            r12.provider = r15;
            r12 = Reflect.apply(r14, r2, [r12]);
            if (r12) { block = 1764; continue; }
            r12 = void 0;
          case 1764:
            r45 = r12;
          case 1767:
            r16[34] = r45;
            r15 = r10.useMemo;
            r14 = [];
            r14[0] = r45;
            r12 = make25343(r16);
            r41 = Reflect.apply(r15, r2, [r12, r14]);
            r14 = r39.protocol;
            if (!(r14 == r6)) { block = 1808; continue; }
            r14 = r11;
          case 1808:
            if (!(r14 == r6)) { block = 1816; continue; }
            r14 = "openai";
          case 1816:
            r16[35] = r14;
            r11 = r39.models;
            r15 = r11[0];
            if (r15) { block = 1839; continue; }
            r15 = "__MODEL__";
          case 1839:
            r16[36] = r15;
            r11 = make25344(r16);
            r16[37] = r11;
            r12 = r39.baseUrl;
            r11 = r12.trim;
            r11 = Reflect.apply(r11, r12, []);
            r52 = r61;
            if (!r11) { block = 1925; continue; }
            r11 = r31[20];
            r11 = Reflect.apply(r36, r2, [r11]);
            r11 = r11.protocolChatUrl;
            r19 = Reflect.apply(r11, r2, [r14, r12, r15]);
            r15 = r19.replace;
            r12 = "{model}";
            r11 = new RegExp("__MODEL__", "g");
            r52 = Reflect.apply(r15, r19, [r11, r12]);
          case 1925:
            r12 = r39.baseUrl;
            r11 = r12.trim;
            r15 = Reflect.apply(r11, r12, []);
            r12 = r15.replace;
            r11 = new RegExp("\\/+$", "");
            r11 = Reflect.apply(r12, r15, [r11, r61]);
            if (!r11) { block = 1980; continue; }
            r12 = r52.startsWith;
            r12 = Reflect.apply(r12, r52, [r11]);
            if (r12) { block = 2001; continue; }
          case 1980:
            r12 = r31[20];
            r12 = Reflect.apply(r36, r2, [r12]);
            r12 = r12.PROTOCOL_PATH_TEXT;
            r60 = r12[r14];
            block = 2016; continue;
          case 2001:
            r12 = r52.slice;
            r11 = r11.length;
            r60 = Reflect.apply(r12, r52, [r11]);
          case 2016:
            if (!r55) { block = 2022; continue; }
            if (r58) { block = 2054; continue; }
          case 2022:
            r11 = r31[20];
            r11 = Reflect.apply(r36, r2, [r11]);
            r14 = r11.LOCAL_AGENT_PROTOCOLS;
            r12 = r14.map;
            r11 = make25346(r16);
            r49 = Reflect.apply(r12, r14, [r11]);
            block = 2079; continue;
          case 2054:
            r11 = r13[14];
            r14 = Reflect.apply(r11, r2, [r55, r58]);
            r12 = r14.map;
            r11 = make25345(r16);
            r49 = Reflect.apply(r12, r14, [r11]);
          case 2079:
            r12 = r10.default;
            r11 = r12.useRef;
            r48 = Reflect.apply(r11, r12, [r6]);
            r12 = r10.default;
            r11 = r12.useRef;
            r42 = Reflect.apply(r11, r12, [r6]);
            r11 = r10.useState;
            r12 = Reflect.apply(r11, r2, [r5]);
            r14 = r12;
            r11 = H.begin(r14);
            r12 = r14;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r15 = r11;
            r7 = r15 === r2;
            r33 = void 0;
            if (r7) { block = 2147; continue; }
            r33 = r12;
          case 2147:
            r12 = void 0;
            if (r7) { block = 2177; continue; }
            step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
            r15 = r11;
            r8 = r15 === r2;
            r12 = void 0;
            r7 = r8;
            if (r8) { block = 2177; continue; }
            r12 = r14;
            r7 = r8;
          case 2177:
            r16[38] = r12;
            if (r7) { block = 2187; continue; }
            H.close(r11, false);
          case 2187:
            r10 = r10.useState;
            r11 = Reflect.apply(r10, r2, [r5]);
            r12 = r11;
            r10 = H.begin(r12);
            r11 = r12;
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r14 = r10;
            r5 = r14 === r2;
            r28 = void 0;
            if (r5) { block = 2225; continue; }
            r28 = r11;
          case 2225:
            r11 = void 0;
            if (r5) { block = 2255; continue; }
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r14 = r10;
            r7 = r14 === r2;
            r11 = void 0;
            r5 = r7;
            if (r7) { block = 2255; continue; }
            r11 = r12;
            r5 = r7;
          case 2255:
            r16[39] = r11;
            if (r5) { block = 2265; continue; }
            H.close(r10, false);
          case 2265:
            r10 = r31[21];
            r10 = Reflect.apply(r36, r2, [r10]);
            r10 = r10.menuStyles;
            r10 = Reflect.apply(r10, r2, [r38]);
            r16[40] = r10;
            r10 = make25347(r16);
            r16[41] = r10;
            r10 = make25348(r16);
            r16[42] = r10;
            r10 = make25349(r16);
            r16[43] = r10;
            r10 = H.scope(r16);
            r10[0] = r2;
            r11 = r13[2];
            r14 = r11.default;
            r12 = make33121(r10);
            r12 = Reflect.apply(r14, r2, [r12]);
            r10[0] = r12;
            r10 = make33122(r10);
            r16[44] = r10;
            r44 = make25351(r16);
            r16[45] = r44;
            r10 = H.scope(r16);
            r10[0] = r2;
            r14 = r11.default;
            r12 = make33123(r10);
            r12 = Reflect.apply(r14, r2, [r12]);
            r10[0] = r12;
            r19 = make33124(r10);
            r16[46] = r19;
            r10 = H.scope(r16);
            r10[0] = r2;
            r12 = r11.default;
            r11 = make33125(r10);
            r11 = Reflect.apply(r12, r2, [r11]);
            r10[0] = r11;
            r10 = make33126(r10);
            r16[47] = r10;
            r14 = r13[12];
            r11 = r14.jsxs;
            r24 = r13[4];
            r10 = r24.View;
            r22 = r14.jsxs;
            r15 = r24.View;
            r23 = "auto";
            if (!r21) { block = 2485; continue; }
            r23 = "none";
          case 2485:
            r12 = {pointerEvents: null, children: null};
            r12.pointerEvents = r23;
            r25 = null;
            if (!r55) { block = 2863; continue; }
            r27 = r14.jsxs;
            r26 = r24.View;
            r23 = {style: null, children: null};
            r56 = r13[15];
            r32 = r56.providerRow;
            r29 = [];
            r29[0] = r32;
            r32 = {borderColor: null, backgroundColor: null};
            r37 = r38.border;
            r32.borderColor = r37;
            r37 = r38.surface;
            r32.backgroundColor = r37;
            r29[1] = r32;
            r23.style = r29;
            r37 = r14.jsx;
            r29 = r13[6];
            r32 = r29.default;
            r29 = {provider: null, modelName: null, vendor: null, vendors: null, plain: true};
            r47 = r55.id;
            r29.provider = r47;
            r47 = r55.name;
            r29.modelName = r47;
            r29.vendor = r45;
            r29.vendors = r41;
            r32 = Reflect.apply(r37, r2, [r32, r29]);
            r29 = [];
            r29[0] = r32;
            r41 = r14.jsxs;
            r37 = r24.View;
            r32 = {style: null, children: null};
            r45 = r56.providerText;
            r32.style = r45;
            r51 = r14.jsx;
            r50 = r13[10];
            r47 = r50.default;
            r45 = {style: null, numberOfLines: 1, children: null};
            r57 = r56.providerName;
            r54 = [];
            r54[0] = r57;
            r57 = {color: null};
            r59 = r38.text;
            r57.color = r59;
            r54[1] = r57;
            r45.style = r54;
            r54 = r55.nameZh;
            if (r54) { block = 2734; continue; }
            r54 = r55.name;
          case 2734:
            r45.children = r54;
            r47 = Reflect.apply(r51, r2, [r47, r45]);
            r45 = [];
            r45[0] = r47;
            r51 = r55.nameZh;
            r47 = null;
            if (!r51) { block = 2835; continue; }
            r54 = r14.jsx;
            r51 = r50.default;
            r50 = {style: null, numberOfLines: 1, children: null};
            r57 = r56.providerSub;
            r56 = [];
            r56[0] = r57;
            r57 = {color: null};
            r59 = r38.textMuted;
            r57.color = r59;
            r56[1] = r57;
            r50.style = r56;
            r55 = r55.name;
            r50.children = r55;
            r47 = Reflect.apply(r54, r2, [r51, r50]);
          case 2835:
            r45[1] = r47;
            r32.children = r45;
            r32 = Reflect.apply(r41, r2, [r37, r32]);
            r29[1] = r32;
            r23.children = r29;
            r25 = Reflect.apply(r27, r2, [r26, r23]);
          case 2863:
            r23 = [];
            r23[0] = r25;
            r37 = r14.jsxs;
            r27 = r24.View;
            r25 = {style: null, children: null};
            r32 = r13[15];
            r26 = r32.baseUrlHead;
            r25.style = r26;
            r45 = r14.jsx;
            r26 = r13[10];
            r41 = r26.default;
            r29 = {style: null, children: null};
            r50 = r32.baseUrlLabel;
            r47 = [];
            r47[0] = r50;
            r50 = {color: null};
            r51 = r38.textSecondary;
            r50.color = r51;
            r47[1] = r50;
            r29.style = r47;
            r51 = "models.channel.baseUrlLabel";
            r47 = Reflect.apply(r34, r2, [r51]);
            r29.children = r47;
            r29 = Reflect.apply(r45, r2, [r41, r29]);
            r41 = [];
            r41[0] = r29;
            r50 = r14.jsx;
            r29 = r13[7];
            r47 = r29.default;
            r45 = {compact: true, variant: "text", title: null, disabled: null, onPress: null};
            r54 = "localAgentSetup.pickProvider";
            r54 = Reflect.apply(r34, r2, [r54]);
            r45.title = r54;
            r45.disabled = r21;
            r54 = make25353(r16);
            r45.onPress = r54;
            r45 = Reflect.apply(r50, r2, [r47, r45]);
            r41[1] = r45;
            r25.children = r41;
            r25 = Reflect.apply(r37, r2, [r27, r25]);
            r23[1] = r25;
            r45 = r14.jsxs;
            r41 = r24.View;
            r27 = {style: null, children: null};
            r37 = r32.urlBox;
            r25 = [];
            r25[0] = r37;
            r37 = {backgroundColor: null};
            r47 = r38.inputBg;
            r37.backgroundColor = r47;
            r25[1] = r37;
            r27.style = r25;
            r50 = r14.jsx;
            r25 = r13[8];
            r47 = r25.default;
            r37 = {style: null, value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, autoCapitalize: "none", autoCorrect: false, keyboardType: "url", accessibilityLabel: null, editable: null};
            r55 = r32.urlInput;
            r54 = [];
            r54[0] = r55;
            r55 = {color: null};
            r56 = r38.text;
            r55.color = r56;
            r54[1] = r55;
            r37.style = r54;
            r54 = r39.baseUrl;
            r37.value = r54;
            r54 = make25354(r16);
            r37.onChangeText = r54;
            r54 = "models.channel.baseUrlPlaceholder";
            r54 = Reflect.apply(r34, r2, [r54]);
            r37.placeholder = r54;
            r54 = r38.placeholder;
            r37.placeholderTextColor = r54;
            r51 = Reflect.apply(r34, r2, [r51]);
            r37.accessibilityLabel = r51;
            r5 = !r21;
            r37.editable = r5;
            r37 = Reflect.apply(r50, r2, [r47, r37]);
            r50 = [];
            r50[0] = r37;
            r55 = r14.jsxs;
            r54 = r24.Pressable;
            r51 = {ref: null, collapsable: false, onPress: null, disabled: null, style: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
            r51.ref = r48;
            r37 = make25355(r16);
            r51.onPress = r37;
            r51.disabled = r21;
            r37 = make25356(r16);
            r51.style = r37;
            r37 = {expanded: null};
            r37.expanded = r33;
            r51.accessibilityState = r37;
            r47 = "localAgentSetup.endpointLabel";
            r59 = Reflect.apply(r34, r2, [r47]);
            r37 = globalThis;
            r56 = H.globalValue("HermesInternal");
            r57 = r56.concat;
            r56 = " ";
            r56 = Reflect.apply(r57, r61, [r59, r56, r60]);
            r51.accessibilityLabel = r56;
            r59 = r14.jsx;
            r57 = r26.default;
            r56 = {style: null, numberOfLines: 1, children: null};
            r62 = r32.endpointChipText;
            r61 = [];
            r61[0] = r62;
            r62 = {color: null};
            r63 = r38.text;
            r62.color = r63;
            r61[1] = r62;
            r56.style = r61;
            r56.children = r60;
            r57 = Reflect.apply(r59, r2, [r57, r56]);
            r56 = [];
            r56[0] = r57;
            r60 = r14.jsx;
            r57 = r31[24];
            r57 = Reflect.apply(r36, r2, [r57]);
            r59 = r57.IconChevronDownOutline14;
            r57 = {size: 12, color: null};
            r61 = r38.textMuted;
            r57.color = r61;
            r57 = Reflect.apply(r60, r2, [r59, r57]);
            r56[1] = r57;
            r51.children = r56;
            r51 = Reflect.apply(r55, r2, [r54, r51]);
            r50[1] = r51;
            r27.children = r50;
            r27 = Reflect.apply(r45, r2, [r41, r27]);
            r23[2] = r27;
            r27 = null;
            if (!r52) { block = 3582; continue; }
            r50 = r14.jsxs;
            r45 = r26.default;
            r41 = {style: null, numberOfLines: 1, children: null};
            r54 = r32.requestLine;
            r51 = [];
            r51[0] = r54;
            r54 = {color: null};
            r55 = r38.textMuted;
            r54.color = r55;
            r51[1] = r54;
            r41.style = r51;
            r51 = "localAgentSetup.requestUrlPreview";
            r54 = Reflect.apply(r34, r2, [r51]);
            r51 = [];
            r51[0] = r54;
            r51[1] = r52;
            r41.children = r51;
            r27 = Reflect.apply(r50, r2, [r45, r41]);
          case 3582:
            r23[3] = r27;
            r27 = r46.length;
            r1 = 1;
            r5 = r27 > r1;
            r27 = null;
            if (!r5) { block = 3895; continue; }
            r50 = r14.jsxs;
            r45 = r24.Pressable;
            r41 = {ref: null, collapsable: false, onPress: null, disabled: null, style: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r41.ref = r42;
            r51 = make25357(r16);
            r41.onPress = r51;
            r41.disabled = r21;
            r51 = r32.selectRow;
            r41.style = r51;
            r55 = "localAgentSetup.regionLabel";
            r51 = Reflect.apply(r34, r2, [r55]);
            r41.accessibilityLabel = r51;
            r54 = r14.jsx;
            r52 = r26.default;
            r51 = {style: null, children: null};
            r57 = r32.selectLabel;
            r56 = [];
            r56[0] = r57;
            r57 = {color: null};
            r59 = r38.textSecondary;
            r57.color = r59;
            r56[1] = r57;
            r51.style = r56;
            r55 = Reflect.apply(r34, r2, [r55]);
            r51.children = r55;
            r52 = Reflect.apply(r54, r2, [r52, r51]);
            r51 = [];
            r51[0] = r52;
            r55 = r14.jsx;
            r54 = r26.default;
            r52 = {style: null, numberOfLines: 1, children: null};
            r57 = r32.selectValue;
            r56 = [];
            r56[0] = r57;
            r57 = {color: null};
            r59 = r38.text;
            r57.color = r59;
            r56[1] = r57;
            r52.style = r56;
            r56 = H.globalValue("HermesInternal");
            r57 = r56.concat;
            r56 = "localAgentSetup.";
            r56 = Reflect.apply(r57, r56, [r58]);
            r56 = Reflect.apply(r34, r2, [r56]);
            r52.children = r56;
            r52 = Reflect.apply(r55, r2, [r54, r52]);
            r51[1] = r52;
            r55 = r14.jsx;
            r52 = r31[24];
            r52 = Reflect.apply(r36, r2, [r52]);
            r54 = r52.IconChevronDownOutline14;
            r52 = {size: 12, color: null};
            r56 = r38.textMuted;
            r52.color = r56;
            r52 = Reflect.apply(r55, r2, [r54, r52]);
            r51[2] = r52;
            r41.children = r51;
            r27 = Reflect.apply(r50, r2, [r45, r41]);
          case 3895:
            r23[4] = r27;
            r27 = null;
            if (!r33) { block = 3975; continue; }
            r45 = r14.jsx;
            r33 = r13[11];
            r41 = r33.default;
            r33 = {visible: true, anchor: null, title: null, onClose: null, children: null};
            r33.anchor = r48;
            r47 = Reflect.apply(r34, r2, [r47]);
            r33.title = r47;
            r47 = make25358(r16);
            r33.onClose = r47;
            r48 = r49.map;
            r47 = make25359(r16);
            r47 = Reflect.apply(r48, r49, [r47]);
            r33.children = r47;
            r27 = Reflect.apply(r45, r2, [r41, r33]);
          case 3975:
            r23[5] = r27;
            r27 = null;
            if (!r28) { block = 4059; continue; }
            r41 = r14.jsx;
            r28 = r13[11];
            r33 = r28.default;
            r28 = {visible: true, anchor: null, title: null, onClose: null, children: null};
            r28.anchor = r42;
            r42 = "localAgentSetup.regionLabel";
            r42 = Reflect.apply(r34, r2, [r42]);
            r28.title = r42;
            r42 = make25360(r16);
            r28.onClose = r42;
            r45 = r46.map;
            r42 = make25361(r16);
            r42 = Reflect.apply(r45, r46, [r42]);
            r28.children = r42;
            r27 = Reflect.apply(r41, r2, [r33, r28]);
          case 4059:
            r23[6] = r27;
            r33 = r14.jsx;
            r28 = r26.default;
            r27 = {style: null, children: null};
            r42 = r32.fieldLabel;
            r41 = [];
            r41[0] = r42;
            r42 = {color: null};
            r45 = r38.textSecondary;
            r42.color = r45;
            r41[1] = r42;
            r27.style = r41;
            r41 = "models.channel.apiKeyLabel";
            r41 = Reflect.apply(r34, r2, [r41]);
            r27.children = r41;
            r27 = Reflect.apply(r33, r2, [r28, r27]);
            r23[7] = r27;
            r33 = r14.jsx;
            r28 = r25.default;
            r27 = {style: null, value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, autoCapitalize: "none", autoCorrect: false, autoComplete: "off", textContentType: "none", importantForAutofill: "no", editable: null};
            r42 = r32.keyField;
            r41 = [];
            r41[0] = r42;
            r42 = {backgroundColor: null, color: null};
            r45 = r38.inputBg;
            r42.backgroundColor = r45;
            r45 = r38.text;
            r42.color = r45;
            r41[1] = r42;
            r27.style = r41;
            r41 = r39.apiKey;
            r27.value = r41;
            r41 = make25362(r16);
            r27.onChangeText = r41;
            r41 = "settings.localAgent.apiKeyPlaceholder";
            r41 = Reflect.apply(r34, r2, [r41]);
            r27.placeholder = r41;
            r41 = r38.placeholder;
            r27.placeholderTextColor = r41;
            r5 = !r21;
            r27.editable = r5;
            r27 = Reflect.apply(r33, r2, [r28, r27]);
            r23[8] = r27;
            r33 = r14.jsx;
            r27 = r13[9];
            r28 = r27.default;
            r27 = {label: null, value: null, onChangeText: null, placeholder: null, maxLength: 60, editable: null};
            r41 = "models.channel.nameLabel";
            r41 = Reflect.apply(r34, r2, [r41]);
            r27.label = r41;
            r41 = r39.name;
            r27.value = r41;
            r41 = make25363(r16);
            r27.onChangeText = r41;
            r41 = "settings.localAgent.nameFallbackHint";
            r41 = Reflect.apply(r34, r2, [r41]);
            r27.placeholder = r41;
            r5 = !r21;
            r27.editable = r5;
            r27 = Reflect.apply(r33, r2, [r28, r27]);
            r23[9] = r27;
            r33 = r14.jsx;
            r28 = r26.default;
            r27 = {style: null, children: null};
            r42 = r32.hintText;
            r41 = [];
            r41[0] = r42;
            r42 = {color: null};
            r45 = r38.textMuted;
            r42.color = r45;
            r41[1] = r42;
            r27.style = r41;
            r41 = "settings.localAgent.channelHint";
            r41 = Reflect.apply(r34, r2, [r41]);
            r27.children = r41;
            r27 = Reflect.apply(r33, r2, [r28, r27]);
            r23[10] = r27;
            r33 = r14.jsxs;
            r28 = r24.View;
            r27 = {style: null, children: null};
            r41 = r32.sectionHead;
            r27.style = r41;
            r45 = r14.jsxs;
            r42 = r24.View;
            r41 = {style: null, children: null};
            r46 = r32.sectionTitleRow;
            r41.style = r46;
            r48 = r14.jsx;
            r47 = r26.default;
            r46 = {style: null, children: null};
            r50 = r32.sectionTitle;
            r49 = [];
            r49[0] = r50;
            r50 = {color: null};
            r51 = r38.textMuted;
            r50.color = r51;
            r49[1] = r50;
            r46.style = r49;
            r49 = "settings.localAgent.models";
            r49 = Reflect.apply(r34, r2, [r49]);
            r46.children = r49;
            r47 = Reflect.apply(r48, r2, [r47, r46]);
            r46 = [];
            r46[0] = r47;
            r47 = r39.models;
            r47 = r47.length;
            r5 = r47 > r0;
            r47 = null;
            if (!r5) { block = 4651; continue; }
            r50 = r14.jsx;
            r49 = r26.default;
            r48 = {style: null, children: null};
            r52 = r32.sectionCount;
            r51 = [];
            r51[0] = r52;
            r52 = {color: null};
            r54 = r38.textMuted;
            r52.color = r54;
            r51[1] = r52;
            r48.style = r51;
            r51 = r39.models;
            r51 = r51.length;
            r48.children = r51;
            r47 = Reflect.apply(r50, r2, [r49, r48]);
          case 4651:
            r46[1] = r47;
            r41.children = r46;
            r42 = Reflect.apply(r45, r2, [r42, r41]);
            r41 = [];
            r41[0] = r42;
            r47 = r14.jsx;
            r46 = r29.default;
            r45 = {compact: true, variant: "ghost", title: null, disabled: null, onPress: null};
            r42 = "models.channel.discover";
            r42 = Reflect.apply(r34, r2, [r42]);
            r45.title = r42;
            r42 = !r4;
            r49 = r42;
            if (!r4) { block = 4718; continue; }
            r49 = r9;
          case 4718:
            if (r49) { block = 4724; continue; }
            r49 = r21;
          case 4724:
            r48 = make25350(r16);
            r45.disabled = r49;
            r45.onPress = r48;
            r45 = Reflect.apply(r47, r2, [r46, r45]);
            r41[1] = r45;
            r27.children = r41;
            r27 = Reflect.apply(r33, r2, [r28, r27]);
            r23[11] = r27;
            r33 = r14.jsxs;
            r28 = r24.View;
            r27 = {style: null, children: null};
            r45 = r32.card;
            r41 = [];
            r41[0] = r45;
            r45 = {backgroundColor: null};
            r46 = r38.cardBg;
            r45.backgroundColor = r46;
            r41[1] = r45;
            r27.style = r41;
            r41 = r39.models;
            r41 = r41.length;
            if (r41 === r0) { block = 4854; continue; }
            r45 = r39.models;
            r41 = r45.map;
            r39 = make25364(r16);
            r41 = Reflect.apply(r41, r45, [r39]);
            block = 5073; continue;
          case 4854:
            r46 = r14.jsxs;
            r45 = r24.View;
            r39 = {style: null, children: null};
            r48 = r32.emptyBlock;
            r47 = [];
            r47[0] = r48;
            r48 = {backgroundColor: null};
            r49 = r38.surface;
            r48.backgroundColor = r49;
            r47[1] = r48;
            r39.style = r47;
            r49 = r14.jsx;
            r48 = r26.default;
            r47 = {style: null, children: null};
            r51 = r32.emptyTitle;
            r50 = [];
            r50[0] = r51;
            r51 = {color: null};
            r52 = r38.text;
            r51.color = r52;
            r50[1] = r51;
            r47.style = r50;
            r50 = "settings.localAgent.modelsEmpty";
            r50 = Reflect.apply(r34, r2, [r50]);
            r47.children = r50;
            r48 = Reflect.apply(r49, r2, [r48, r47]);
            r47 = [];
            r47[0] = r48;
            r50 = r14.jsx;
            r49 = r26.default;
            r48 = {style: null, children: null};
            r52 = r32.emptyHint;
            r51 = [];
            r51[0] = r52;
            r52 = {color: null};
            r54 = r38.textMuted;
            r52.color = r54;
            r51[1] = r52;
            r48.style = r51;
            r51 = "settings.localAgent.modelsEmptyHint";
            r51 = Reflect.apply(r34, r2, [r51]);
            r48.children = r51;
            r48 = Reflect.apply(r50, r2, [r49, r48]);
            r47[1] = r48;
            r39.children = r47;
            r41 = Reflect.apply(r46, r2, [r45, r39]);
          case 5073:
            r51 = make25352(r16);
            r39 = [];
            r39[0] = r41;
            r46 = r14.jsx;
            r45 = r24.View;
            r41 = {style: null};
            r48 = r32.separator;
            r47 = [];
            r47[0] = r48;
            r48 = {backgroundColor: null};
            r49 = r38.border;
            r48.backgroundColor = r49;
            r47[1] = r48;
            r41.style = r47;
            r41 = Reflect.apply(r46, r2, [r45, r41]);
            r39[1] = r41;
            r46 = r14.jsxs;
            r45 = r24.View;
            r41 = {style: null, children: null};
            r47 = r32.manualRow;
            r41.style = r47;
            r49 = r14.jsx;
            r48 = r25.default;
            r47 = {style: null, value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, autoCapitalize: "none", autoCorrect: false, maxLength: 120, editable: null, returnKeyType: "done", onSubmitEditing: null};
            r52 = r32.manualInput;
            r50 = [];
            r50[0] = r52;
            r52 = {backgroundColor: null, color: null};
            r54 = r38.inputBg;
            r52.backgroundColor = r54;
            r54 = r38.text;
            r52.color = r54;
            r50[1] = r52;
            r47.style = r50;
            r47.value = r53;
            r50 = make25365(r16);
            r47.onChangeText = r50;
            r50 = "settings.localAgent.manualModelPlaceholder";
            r50 = Reflect.apply(r34, r2, [r50]);
            r47.placeholder = r50;
            r50 = r38.placeholder;
            r47.placeholderTextColor = r50;
            r5 = !r21;
            r47.editable = r5;
            r47.onSubmitEditing = r51;
            r48 = Reflect.apply(r49, r2, [r48, r47]);
            r47 = [];
            r47[0] = r48;
            r50 = r14.jsx;
            r49 = r29.default;
            r48 = {compact: true, variant: "ghost", title: null, disabled: null, onPress: null};
            r52 = "settings.localAgent.manualModelAdd";
            r52 = Reflect.apply(r34, r2, [r52]);
            r48.title = r52;
            r52 = r53.trim;
            r52 = Reflect.apply(r52, r53, []);
            r5 = !r52;
            r48.disabled = r5;
            r48.onPress = r51;
            r48 = Reflect.apply(r50, r2, [r49, r48]);
            r47[1] = r48;
            r41.children = r47;
            r41 = Reflect.apply(r46, r2, [r45, r41]);
            r39[2] = r41;
            r27.children = r39;
            r27 = Reflect.apply(r33, r2, [r28, r27]);
            r23[12] = r27;
            r39 = r14.jsx;
            r28 = r26.default;
            r27 = {style: null, children: null};
            r41 = r32.fieldLabel;
            r33 = [];
            r33[0] = r41;
            r41 = {color: null};
            r45 = r38.textSecondary;
            r41.color = r45;
            r33[1] = r41;
            r27.style = r33;
            r33 = "localAgentSetup.testModel";
            r41 = Reflect.apply(r34, r2, [r33]);
            r27.children = r41;
            r27 = Reflect.apply(r39, r2, [r28, r27]);
            r23[13] = r27;
            r28 = r14.jsx;
            r27 = r25.default;
            r25 = {value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, autoCapitalize: "none", autoCorrect: false, style: null, accessibilityLabel: null};
            r25.value = r43;
            r39 = make25366(r16);
            r25.onChangeText = r39;
            r39 = "settings.localAgent.testModelPlaceholder";
            r39 = Reflect.apply(r34, r2, [r39]);
            r25.placeholder = r39;
            r39 = r38.placeholder;
            r25.placeholderTextColor = r39;
            r41 = r32.manualInput;
            r39 = [];
            r39[0] = r41;
            r41 = {backgroundColor: null, color: null};
            r45 = r38.inputBg;
            r41.backgroundColor = r45;
            r45 = r38.text;
            r41.color = r45;
            r39[1] = r41;
            r25.style = r39;
            r33 = Reflect.apply(r34, r2, [r33]);
            r25.accessibilityLabel = r33;
            r25 = Reflect.apply(r28, r2, [r27, r25]);
            r23[14] = r25;
            r28 = r14.jsxs;
            r27 = r24.View;
            r25 = {style: null, children: null};
            r33 = r32.actions;
            r25.style = r33;
            r41 = r14.jsx;
            r39 = r29.default;
            r33 = {title: null, variant: "ghost", disabled: null, loading: null, onPress: null, style: null};
            r45 = "localAgentSetup.testConnection";
            r45 = Reflect.apply(r34, r2, [r45]);
            r33.title = r45;
            if (!r4) { block = 5655; continue; }
            r42 = !r43;
          case 5655:
            if (r42) { block = 5661; continue; }
            r42 = r9;
          case 5661:
            if (r42) { block = 5667; continue; }
            r42 = r21;
          case 5667:
            r33.disabled = r42;
            r33.loading = r9;
            r42 = make25367(r16);
            r33.onPress = r42;
            r42 = r32.actionPrimary;
            r33.style = r42;
            r39 = Reflect.apply(r41, r2, [r39, r33]);
            r33 = [];
            r33[0] = r39;
            r39 = null;
            if (!r9) { block = 5766; continue; }
            r43 = r14.jsx;
            r42 = r29.default;
            r41 = {title: null, variant: "ghost", onPress: null, style: null};
            r45 = "common.cancel";
            r45 = Reflect.apply(r34, r2, [r45]);
            r41.title = r45;
            r41.onPress = r44;
            r44 = r32.actionSecondary;
            r41.style = r44;
            r39 = Reflect.apply(r43, r2, [r42, r41]);
          case 5766:
            r33[1] = r39;
            r25.children = r33;
            r25 = Reflect.apply(r28, r2, [r27, r25]);
            r23[15] = r25;
            r25 = null;
            if (!r40) { block = 5899; continue; }
            r33 = r14.jsx;
            r28 = r26.default;
            r27 = r32.hintText;
            r39 = [];
            r39[0] = r27;
            r27 = "cancelled";
            if (r40 === r27) { block = 5829; continue; }
            r42 = r38.errorSoft;
            block = 5834; continue;
          case 5829:
            r42 = r38.textMuted;
          case 5834:
            r27 = {style: null, accessibilityLiveRegion: "polite", children: null};
            r41 = {color: null};
            r41.color = r42;
            r39[1] = r41;
            r27.style = r39;
            r37 = H.globalValue("HermesInternal");
            r39 = r37.concat;
            r37 = "localAgentSetup.error.";
            r37 = Reflect.apply(r39, r37, [r40]);
            r37 = Reflect.apply(r34, r2, [r37]);
            r27.children = r37;
            r25 = Reflect.apply(r33, r2, [r28, r27]);
          case 5899:
            r23[16] = r25;
            r25 = null;
            if (!r35) { block = 6015; continue; }
            r28 = r14.jsx;
            r27 = r26.default;
            r26 = {style: null, accessibilityLiveRegion: "polite", children: null};
            r37 = r32.hintText;
            r33 = [];
            r33[0] = r37;
            r37 = {color: null};
            r38 = r38.primary;
            r37.color = r38;
            r33[1] = r37;
            r26.style = r33;
            r33 = {model: null};
            r31 = r31[15];
            r31 = Reflect.apply(r36, r2, [r31]);
            r31 = r31.stripModelGroup;
            r31 = Reflect.apply(r31, r2, [r35]);
            r33.model = r31;
            r31 = "localAgentSetup.testPassed";
            r31 = Reflect.apply(r34, r2, [r31, r33]);
            r26.children = r31;
            r25 = Reflect.apply(r28, r2, [r27, r26]);
          case 6015:
            r23[17] = r25;
            r26 = r14.jsxs;
            r25 = r24.View;
            r24 = {style: null, children: null};
            r27 = r32.actions;
            r24.style = r27;
            r31 = r14.jsx;
            r28 = r29.default;
            r27 = {title: null, disabled: null, loading: null, onPress: null, style: null};
            r33 = "common.save";
            r33 = Reflect.apply(r34, r2, [r33]);
            r27.title = r33;
            r33 = !r20;
            if (!r20) { block = 6087; continue; }
            r33 = r9;
          case 6087:
            r27.disabled = r33;
            r27.loading = r21;
            r33 = make25368(r16);
            r27.onPress = r33;
            r33 = r32.actionPrimary;
            r27.style = r33;
            r28 = Reflect.apply(r31, r2, [r28, r27]);
            r27 = [];
            r27[0] = r28;
            r28 = null;
            if (!r30) { block = 6195; continue; }
            r31 = r14.jsx;
            r30 = r29.default;
            r29 = {variant: "danger", title: null, disabled: null, onPress: null, style: null};
            r33 = "common.delete";
            r33 = Reflect.apply(r34, r2, [r33]);
            r29.title = r33;
            r29.disabled = r21;
            r33 = make25369(r16);
            r29.onPress = r33;
            r32 = r32.actionSecondary;
            r29.style = r32;
            r28 = Reflect.apply(r31, r2, [r30, r29]);
          case 6195:
            r27[1] = r28;
            r24.children = r27;
            r24 = Reflect.apply(r26, r2, [r25, r24]);
            r23[18] = r24;
            r12.children = r23;
            r15 = Reflect.apply(r22, r2, [r15, r12]);
            r12 = [];
            r12[0] = r15;
            r15 = r14.jsx;
            r13 = r13[5];
            r14 = r13.default;
            r13 = {dirty: null, busy: null, canSave: null, onSave: null, onLeave: null, register: null, onBeforeLeave: null};
            r13.dirty = r3;
            r13.busy = r21;
            if (!r20) { block = 6269; continue; }
            r20 = !r9;
          case 6269:
            r9 = {children: null};
            r13.canSave = r20;
            r13.onSave = r19;
            r13.onLeave = r18;
            r13.register = r17;
            r16 = make25370(r16);
            r13.onBeforeLeave = r16;
            r13 = Reflect.apply(r15, r2, [r14, r13]);
            r12[1] = r13;
            r9.children = r12;
            r9 = Reflect.apply(r11, r2, [r10, r9]);
            return r9;
        }
      }
    }, env);
  }

  // F25332
  function make25332(env) {
    return H.capture(function fn25332() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[0];
      r0 = null;
      r1 = null;
      if (r3) {
        r3 = r2[8];
        r4 = r3.channels;
        r3 = r4.find;
        r2 = make33110(r2);
        r2 = Reflect.apply(r3, r4, [r2]);
        if (!(!(r2 == r0))) {
          r2 = null;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F25333
  function make25333(env) {
    return H.capture(function fn25333() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r1 = r2[10];
      r0 = null;
      if (!(!(r1 == r0))) {
        r3 = r2[0];
        if (!(!(r3 == r0))) {
          r2 = env.p;
          r4 = r2[0];
          r2 = r2[1];
          r2 = r2[15];
          r0 = void 0;
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = r2.newAgentChannelId;
          r3 = Reflect.apply(r2, r0, []);
        }
        r2 = {id: null, name: "", baseUrl: "", apiKey: "", models: null, protocol: "openai"};
        r2.id = r3;
        r3 = [];
        r2.models = r3;
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F25334
  function make25334(env) {
    return H.capture(function fn25334() {
      return make33111(env);
    }, env);
  }

  // F25335
  function make25335(env) {
    return H.capture(function fn25335() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[22];
      r2 = r3.current;
      if (!(r2)) {
        r2 = r1[10];
        if (r2) {
          r0 = true;
          r3.current = r0;
          r1 = r1[12];
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, [r2]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25336 · resolveTestModelId
  function make25336(env) {
    return H.capture(function resolveTestModelId(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r2 = env.p;
      r2 = H.scope(r2);
      r3 = arg1;
      r2[0] = r3;
      r5 = r4[11];
      r8 = r5.models;
      r6 = [];
      r7 = 0;
      r9 = r6;
      r0 = H.append(r9, r8, r7);
      r5 = r4[18];
      r4 = r5.trim;
      r4 = Reflect.apply(r4, r5, []);
      H.own(r6, r0, r4, true);
      r5 = r6.filter;
      r4 = globalThis;
      r4 = H.globalValue("Boolean");
      r5 = Reflect.apply(r5, r6, [r4]);
      r4 = r5.find;
      r2 = make33112(r2);
      r2 = Reflect.apply(r4, r5, [r2]);
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F25337
  function make25337(env) {
    return H.capture(function fn25337() {
      const scope = H.scope(env);
      const value = {};
      scope[0] = value;
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[1] = value3;
      const value4 = env[11];
      const get_models = value4.models;
      const get_forEach = get_models.forEach;
      const fn_note = make33113(scope);
      Reflect.apply(get_forEach, get_models, [fn_note]);
      const value5 = {vendors: null, byModel: null};
      value5.vendors = value;
      value5.byModel = value3;
      return value5;
    }, env);
  }

  // F25338
  function make25338(env) {
    return H.capture(function fn25338(arg1) {
      const value = env[28];
      const get_byModel = value.byModel;
      const get_get = get_byModel.get;
      return Reflect.apply(get_get, get_byModel, [arg1]);
    }, env);
  }

  // F25339 · resetConnection
  function make25339(env) {
    return H.capture(function resetConnection() {
    }, env);
  }

  // F25340 · setField
  function make25340(env) {
    return H.capture(function setField(arg1, arg2) {
    }, env);
  }

  // F25341
  function make25341(env) {
    return H.capture(function fn25341() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[3];
      r2 = null;
      if (!(r4 == r2)) {
        r4 = r3[30];
        if (!(typeof r4 === "function")) {
          r7 = "Trying to call a non-function";
          r4 = H.invalid(r7);
        }
        r4 = r3[17];
        r6 = r4.current;
        if (!(r6 == r2)) {
          r5 = r6.abort;
          r5 = Reflect.apply(r5, r6, []);
        }
        r4.current = r2;
        r4 = r3[14];
        r1 = false;
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r1]);
        r5 = r3[15];
        r4 = "";
        r4 = Reflect.apply(r5, r0, [r4]);
        r4 = r3[13];
        r4 = Reflect.apply(r4, r0, [r2]);
        r5 = r3[12];
        r4 = make33115(r3);
        r4 = Reflect.apply(r5, r0, [r4]);
        r3 = r3[4];
        if (!(r3 == r2)) {
          r3 = Reflect.apply(r3, r0, []);
        }
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25342
  function make25342(env) {
    return H.capture(function fn25342(arg1) {
      const get_baseUrl = arg1.baseUrl;
      const value = env[11];
      const get_baseUrl2 = value.baseUrl;
      const get_trim = get_baseUrl2.trim;
      const value2 = Reflect.apply(get_trim, get_baseUrl2, []);
      return get_baseUrl === value2;
    }, env);
  }

  // F25343
  function make25343(env) {
    return H.capture(function fn25343() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r4 = r1[34];
            r3 = null;
            if (!r4) { block = 45; continue; }
            r1 = env.p;
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[18];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r1 = r1.vendorLogoOf;
            r3 = Reflect.apply(r1, r0, [r4]);
          case 45:
            if (!r4) { block = 51; continue; }
            if (r3) { block = 55; continue; }
          case 51:
            r1 = {};
            block = 65; continue;
          case 55:
            r2 = {};
            H.own(r2, r4, r3, true);
            r1 = r2;
          case 65:
            return r1;
        }
      }
    }, env);
  }

  // F25344 · resolveUrl
  function make25344(env) {
    return H.capture(function resolveUrl(arg1, arg2) {
    }, env);
  }

  // F25345
  function make25345(env) {
    return H.capture(function fn25345(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r1 = H.scope(env);
      r7 = arg1;
      r1[0] = r7;
      r2 = r4[32];
      r3 = r2.endpoints;
      r2 = r3.find;
      r1 = make33116(r1);
      r6 = Reflect.apply(r2, r3, [r1]);
      r1 = {protocol: null, url: null};
      r1.protocol = r7;
      r3 = "";
      r2 = r3;
      if (r6) {
        r5 = r4[37];
        r6 = r6.baseUrl;
        if (!(typeof r5 === "function")) {
          r11 = "Trying to call a non-function";
          r5 = H.invalid(r11);
        }
        r5 = r6.trim;
        r5 = Reflect.apply(r5, r6, []);
        if (r5) {
          r5 = env.p;
          r8 = r5[0];
          r5 = r5[1];
          r5 = r5[20];
          r0 = void 0;
          r5 = Reflect.apply(r8, r0, [r5]);
          r5 = r5.protocolChatUrl;
          r4 = r4[36];
          r7 = Reflect.apply(r5, r0, [r7, r6, r4]);
          r6 = r7.replace;
          r5 = "{model}";
          r4 = new RegExp("__MODEL__", "g");
          r3 = Reflect.apply(r6, r7, [r4, r5]);
        }
        r2 = r3;
      }
      r1.url = r2;
      return r1;
    }, env);
  }

  // F25346
  function make25346(env) {
    return H.capture(function fn25346(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = env;
      r6 = arg1;
      r1 = {protocol: null, url: null};
      r1.protocol = r6;
      r2 = r3[37];
      r4 = r3[11];
      r5 = r4.baseUrl;
      if (!(typeof r2 === "function")) {
        r10 = "Trying to call a non-function";
        r2 = H.invalid(r10);
      }
      r2 = r5.trim;
      r4 = Reflect.apply(r2, r5, []);
      r2 = "";
      if (r4) {
        r4 = env.p;
        r7 = r4[0];
        r4 = r4[1];
        r4 = r4[20];
        r0 = void 0;
        r4 = Reflect.apply(r7, r0, [r4]);
        r4 = r4.protocolChatUrl;
        r3 = r3[36];
        r6 = Reflect.apply(r4, r0, [r6, r5, r3]);
        r5 = r6.replace;
        r4 = "{model}";
        r3 = new RegExp("__MODEL__", "g");
        r2 = Reflect.apply(r5, r6, [r3, r4]);
      }
      r1.url = r2;
      return r1;
    }, env);
  }

  // F25347 · applyPreset
  function make25347(env) {
    return H.capture(function applyPreset(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r3 = H.scope(null);
      r5 = arg1;
      r3[0] = r5;
      r5 = arg2;
      r3[1] = r5;
      r5 = r4[32];
      r2 = null;
      r1 = r5 == r2;
      r0 = void 0;
      r6 = void 0;
      if (!(r1)) {
        r8 = r5.endpoints;
        r7 = r8.find;
        r5 = make33117(r3);
        r6 = Reflect.apply(r7, r8, [r5]);
      }
      r3[2] = r6;
      if (!(r6)) {
        return r0;
      }
      r5 = r4[31];
      r6 = r6.baseUrl;
      if (!(typeof r5 === "function")) {
        r9 = "Trying to call a non-function";
        r5 = H.invalid(r9);
      }
      r5 = H.scope(null);
      r7 = "baseUrl";
      r5[0] = r7;
      r5[1] = r6;
      r6 = r4[30];
      if (!(typeof r6 === "function")) {
        r9 = "Trying to call a non-function";
        r6 = H.invalid(r9);
      }
      r6 = r4[17];
      r8 = r6.current;
      if (!(r8 == r2)) {
        r7 = r8.abort;
        r7 = Reflect.apply(r7, r8, []);
      }
      r6.current = r2;
      r6 = r4[14];
      r1 = false;
      r6 = Reflect.apply(r6, r0, [r1]);
      r7 = r4[15];
      r6 = "";
      r6 = Reflect.apply(r7, r0, [r6]);
      r6 = r4[13];
      r6 = Reflect.apply(r6, r0, [r2]);
      r4 = r4[12];
      r5 = make33114(r5);
      r5 = Reflect.apply(r4, r0, [r5]);
      r3 = make33118(r3);
      r3 = Reflect.apply(r4, r0, [r3]);
      return r0;
    }, env);
  }

  // F25348 · applyPresetLine
  function make25348(env) {
    return H.capture(function applyPresetLine(arg1) {
    }, env);
  }

  // F25349 · pickEndpoint
  function make25349(env) {
    return H.capture(function pickEndpoint(arg1) {
    }, env);
  }

  // F25350 · openModels
  function make25350(env) {
    return H.capture(function openModels() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r0 = r5[23];
      if (!(r0)) {
        r0 = void 0;
        return r0;
      }
      r4 = r5[5];
      r1 = null;
      if (!(r4 == r1)) {
        r3 = {baseUrl: null, apiKey: null, sessionId: null, protocol: null, providerId: null, providerName: null, selected: null, onChange: null};
        r6 = r5[11];
        r7 = r6.baseUrl;
        r3.baseUrl = r7;
        r7 = r6.apiKey;
        r3.apiKey = r7;
        r7 = r6.id;
        r3.sessionId = r7;
        r7 = r6.protocol;
        r3.protocol = r7;
        r7 = r6.providerId;
        r3.providerId = r7;
        r8 = r5[32];
        r2 = r8 == r1;
        r0 = void 0;
        r7 = void 0;
        if (!(r2)) {
          r7 = r8.name;
        }
        if (!(!(r7 == r1))) {
          r7 = r6.name;
        }
        r3.providerName = r7;
        r6 = r6.models;
        r3.selected = r6;
        r5 = make33120(r5);
        r3.onChange = r5;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25351 · cancelConnection
  function make25351(env) {
    return H.capture(function cancelConnection() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[30];
      if (!(typeof r4 === "function")) {
        r7 = "Trying to call a non-function";
        r4 = H.invalid(r7);
      }
      r4 = r3[17];
      r6 = r4.current;
      r2 = null;
      if (!(r6 == r2)) {
        r5 = r6.abort;
        r5 = Reflect.apply(r5, r6, []);
      }
      r4.current = r2;
      r4 = r3[14];
      r1 = false;
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r1]);
      r5 = r3[15];
      r4 = "";
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r3[13];
      r3 = Reflect.apply(r4, r0, [r2]);
      r3 = "cancelled";
      r3 = Reflect.apply(r4, r0, [r3]);
      return r0;
    }, env);
  }

  // F25352 · addManualModel
  function make25352(env) {
    return H.capture(function addManualModel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = env;
      r5 = r6[18];
      r4 = r5.trim;
      r7 = Reflect.apply(r4, r5, []);
      if (!(r7)) {
        r1 = void 0;
        return r1;
      }
      r5 = r6[11];
      r8 = r5.models;
      r4 = r8.includes;
      r4 = Reflect.apply(r4, r8, [r7]);
      if (!(r4)) {
        r4 = r6[31];
        r10 = r5.models;
        r5 = [];
        r9 = 0;
        r11 = r5;
        r0 = H.append(r11, r10, r9);
        H.own(r5, r0, r7, true);
        if (!(typeof r4 === "function")) {
          r11 = "Trying to call a non-function";
          r4 = H.invalid(r11);
        }
        r4 = H.scope(null);
        r7 = "models";
        r4[0] = r7;
        r4[1] = r5;
        r5 = r6[30];
        if (!(typeof r5 === "function")) {
          r11 = "Trying to call a non-function";
          r5 = H.invalid(r11);
        }
        r5 = r6[17];
        r8 = r5.current;
        r3 = null;
        if (!(r8 == r3)) {
          r7 = r8.abort;
          r7 = Reflect.apply(r7, r8, []);
        }
        r5.current = r3;
        r5 = r6[14];
        r2 = false;
        r1 = void 0;
        r5 = Reflect.apply(r5, r1, [r2]);
        r7 = r6[15];
        r5 = "";
        r7 = Reflect.apply(r7, r1, [r5]);
        r7 = r6[13];
        r7 = Reflect.apply(r7, r1, [r3]);
        r7 = r6[12];
        r4 = make33114(r4);
        r4 = Reflect.apply(r7, r1, [r4]);
        r4 = r6[19];
        r4 = Reflect.apply(r4, r1, [r5]);
        return r1;
      }
      r4 = env.p;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[22];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.showToast;
      r4 = {text: null, tone: "warn"};
      r7 = r6[6];
      r6 = "settings.localAgent.modelDuplicate";
      r6 = Reflect.apply(r7, r1, [r6]);
      r4.text = r6;
      r4 = Reflect.apply(r5, r1, [r4]);
      return r1;
    }, env);
  }

  // F25353 · onPress
  function make25353(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r3 = r2[2];
      r0 = null;
      r1 = r3 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = Reflect.apply(r3, r0, []);
      }
      return r2;
    }, env);
  }

  // F25354 · onChangeText
  function make25354(env) {
    return H.capture(function onChangeText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = r4[31];
      if (!(typeof r3 === "function")) {
        r8 = "Trying to call a non-function";
        r3 = H.invalid(r8);
      }
      r5 = arg1;
      r3 = H.scope(null);
      r6 = "baseUrl";
      r3[0] = r6;
      r3[1] = r5;
      r5 = r4[30];
      if (!(typeof r5 === "function")) {
        r8 = "Trying to call a non-function";
        r5 = H.invalid(r8);
      }
      r5 = r4[17];
      r7 = r5.current;
      r2 = null;
      if (!(r7 == r2)) {
        r6 = r7.abort;
        r6 = Reflect.apply(r6, r7, []);
      }
      r5.current = r2;
      r5 = r4[14];
      r1 = false;
      r0 = void 0;
      r5 = Reflect.apply(r5, r0, [r1]);
      r6 = r4[15];
      r5 = "";
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r4[13];
      r5 = Reflect.apply(r5, r0, [r2]);
      r4 = r4[12];
      r3 = make33114(r3);
      r3 = Reflect.apply(r4, r0, [r3]);
      return r0;
    }, env);
  }

  // F25355 · onPress
  function make25355(env) {
    return H.capture(function onPress() {
      const value = env[38];
      return value(true);
    }, env);
  }

  // F25356 · style
  function make25356(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = r1.pressed;
      r3 = env.p;
      r1 = r3[15];
      r4 = r1.endpointChip;
      r1 = [];
      r1[0] = r4;
      r4 = {borderColor: null};
      r5 = env;
      r5 = r5[7];
      r5 = r5.border;
      r4.borderColor = r5;
      r1[1] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[23];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  // F25357 · onPress
  function make25357(env) {
    return H.capture(function onPress() {
      const value = env[39];
      return value(true);
    }, env);
  }

  // F25358 · onClose
  function make25358(env) {
    return H.capture(function onClose() {
      const value = env[38];
      return value(false);
    }, env);
  }

  // F25359
  function make25359(env) {
    return H.capture(function fn25359(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      r13 = env;
      r5 = H.scope(env);
      r1 = arg1;
      r5[0] = r1;
      r16 = env.p;
      r12 = r16[12];
      r4 = r12.jsx;
      r8 = r16[4];
      r3 = r8.Pressable;
      r2 = {onPress: null, style: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
      r5 = make33127(r5);
      r2.onPress = r5;
      r5 = make33128(r13);
      r2.style = r5;
      r5 = {selected: null};
      r6 = r1.protocol;
      r15 = r13[35];
      r0 = r6 === r15;
      r5.selected = r0;
      r2.accessibilityState = r5;
      r11 = r16[0];
      r10 = r16[1];
      r5 = r10[20];
      r0 = void 0;
      r5 = Reflect.apply(r11, r0, [r5]);
      r6 = r5.PROTOCOL_LABELS;
      r5 = r1.protocol;
      r14 = r6[r5];
      r9 = r1.url;
      if (!(r9)) {
        r5 = r10[20];
        r5 = Reflect.apply(r11, r0, [r5]);
        r6 = r5.PROTOCOL_PATH_TEXT;
        r5 = r1.protocol;
        r9 = r6[r5];
      }
      r5 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r7 = r5.concat;
      r6 = " ";
      r5 = "";
      r5 = Reflect.apply(r7, r5, [r14, r6, r9]);
      r2.accessibilityLabel = r5;
      r7 = r12.jsxs;
      r6 = r8.View;
      r5 = {style: null, children: null};
      r20 = r16[15];
      r9 = r20.menuRow;
      r5.style = r9;
      r14 = r12.jsxs;
      r9 = r8.View;
      r8 = {style: null, children: null};
      r17 = r20.menuText;
      r8.style = r17;
      r19 = r12.jsx;
      r17 = r16[10];
      r18 = r17.default;
      r16 = r13[40];
      r16 = r16.itemText;
      r21 = [];
      r21[0] = r16;
      r16 = r1.protocol;
      r22 = r16 === r15;
      if (r22) {
        r16 = {color: null};
        r23 = r13[7];
        r23 = r23.accent;
        r16.color = r23;
        r22 = r16;
      }
      r16 = {style: null, numberOfLines: 1, children: null};
      r21[1] = r22;
      r16.style = r21;
      r21 = r10[20];
      r21 = Reflect.apply(r11, r0, [r21]);
      r22 = r21.PROTOCOL_LABELS;
      r21 = r1.protocol;
      r21 = r22[r21];
      r16.children = r21;
      r18 = Reflect.apply(r19, r0, [r18, r16]);
      r16 = [];
      r16[0] = r18;
      r19 = r12.jsx;
      r18 = r17.default;
      r17 = {style: null, numberOfLines: 1, children: null};
      r21 = r20.menuPath;
      r20 = [];
      r20[0] = r21;
      r21 = {color: null};
      r13 = r13[7];
      r22 = r13.textMuted;
      r21.color = r22;
      r20[1] = r21;
      r17.style = r20;
      r20 = r1.url;
      if (!(r20)) {
        r21 = r10[20];
        r21 = Reflect.apply(r11, r0, [r21]);
        r22 = r21.PROTOCOL_PATH_TEXT;
        r21 = r1.protocol;
        r20 = r22[r21];
      }
      r17.children = r20;
      r17 = Reflect.apply(r19, r0, [r18, r17]);
      r16[1] = r17;
      r8.children = r16;
      r9 = Reflect.apply(r14, r0, [r9, r8]);
      r8 = [];
      r8[0] = r9;
      r14 = r1.protocol;
      r9 = null;
      if (!(!(r14 === r15))) {
        r12 = r12.jsx;
        r10 = r10[24];
        r10 = Reflect.apply(r11, r0, [r10]);
        r11 = r10.IconCheckOutline16;
        r10 = {size: 16, color: null};
        r13 = r13.accent;
        r10.color = r13;
        r9 = Reflect.apply(r12, r0, [r11, r10]);
      }
      r8[1] = r9;
      r5.children = r8;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r2.children = r5;
      r1 = r1.protocol;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F25360 · onClose
  function make25360(env) {
    return H.capture(function onClose() {
      const value = env[39];
      return value(false);
    }, env);
  }

  // F25361
  function make25361(env) {
    return H.capture(function fn25361(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r14 = env;
      r7 = H.scope(env);
      r5 = arg1;
      r7[0] = r5;
      r11 = env.p;
      r12 = r11[12];
      r4 = r12.jsx;
      r6 = r11[4];
      r3 = r6.Pressable;
      r2 = {onPress: null, style: null, accessibilityRole: "button", accessibilityState: null, children: null};
      r7 = make33129(r7);
      r2.onPress = r7;
      r7 = make33130(r14);
      r2.style = r7;
      r7 = {selected: null};
      r8 = r14[33];
      r1 = r5 === r8;
      r7.selected = r1;
      r2.accessibilityState = r7;
      r8 = r12.jsxs;
      r7 = r6.View;
      r6 = {style: null, children: null};
      r9 = r11[15];
      r9 = r9.menuRow;
      r6.style = r9;
      r13 = r12.jsx;
      r9 = r11[10];
      r10 = r9.default;
      r9 = r14[40];
      r9 = r9.itemText;
      r15 = [];
      r15[0] = r9;
      r16 = r1;
      if (r16) {
        r9 = {color: null};
        r17 = r14[7];
        r17 = r17.accent;
        r9.color = r17;
        r16 = r9;
      }
      r9 = {style: null, numberOfLines: 1, children: null};
      r15[1] = r16;
      r9.style = r15;
      r16 = r14[6];
      r15 = globalThis;
      r15 = H.globalValue("HermesInternal");
      r17 = r15.concat;
      r15 = "localAgentSetup.";
      r15 = Reflect.apply(r17, r15, [r5]);
      r0 = void 0;
      r15 = Reflect.apply(r16, r0, [r15]);
      r9.children = r15;
      r10 = Reflect.apply(r13, r0, [r10, r9]);
      r9 = [];
      r9[0] = r10;
      r10 = null;
      if (r1) {
        r13 = r12.jsx;
        r12 = r11[0];
        r11 = r11[1];
        r11 = r11[24];
        r11 = Reflect.apply(r12, r0, [r11]);
        r12 = r11.IconCheckOutline16;
        r11 = {size: 16, color: null};
        r14 = r14[7];
        r14 = r14.accent;
        r11.color = r14;
        r10 = Reflect.apply(r13, r0, [r12, r11]);
      }
      r9[1] = r10;
      r6.children = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r2.children = r6;
      r2 = Reflect.apply(r4, r0, [r3, r2, r5]);
      return r2;
    }, env);
  }

  // F25362 · onChangeText
  function make25362(env) {
    return H.capture(function onChangeText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = r4[31];
      if (!(typeof r3 === "function")) {
        r8 = "Trying to call a non-function";
        r3 = H.invalid(r8);
      }
      r5 = arg1;
      r3 = H.scope(null);
      r6 = "apiKey";
      r3[0] = r6;
      r3[1] = r5;
      r5 = r4[30];
      if (!(typeof r5 === "function")) {
        r8 = "Trying to call a non-function";
        r5 = H.invalid(r8);
      }
      r5 = r4[17];
      r7 = r5.current;
      r2 = null;
      if (!(r7 == r2)) {
        r6 = r7.abort;
        r6 = Reflect.apply(r6, r7, []);
      }
      r5.current = r2;
      r5 = r4[14];
      r1 = false;
      r0 = void 0;
      r5 = Reflect.apply(r5, r0, [r1]);
      r6 = r4[15];
      r5 = "";
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r4[13];
      r5 = Reflect.apply(r5, r0, [r2]);
      r4 = r4[12];
      r3 = make33114(r3);
      r3 = Reflect.apply(r4, r0, [r3]);
      return r0;
    }, env);
  }

  // F25363 · onChangeText
  function make25363(env) {
    return H.capture(function onChangeText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = r4[31];
      if (!(typeof r3 === "function")) {
        r8 = "Trying to call a non-function";
        r3 = H.invalid(r8);
      }
      r5 = arg1;
      r3 = H.scope(null);
      r6 = "name";
      r3[0] = r6;
      r3[1] = r5;
      r5 = r4[30];
      if (!(typeof r5 === "function")) {
        r8 = "Trying to call a non-function";
        r5 = H.invalid(r8);
      }
      r5 = r4[17];
      r7 = r5.current;
      r2 = null;
      if (!(r7 == r2)) {
        r6 = r7.abort;
        r6 = Reflect.apply(r6, r7, []);
      }
      r5.current = r2;
      r5 = r4[14];
      r1 = false;
      r0 = void 0;
      r5 = Reflect.apply(r5, r0, [r1]);
      r6 = r4[15];
      r5 = "";
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r4[13];
      r5 = Reflect.apply(r5, r0, [r2]);
      r4 = r4[12];
      r3 = make33114(r3);
      r3 = Reflect.apply(r4, r0, [r3]);
      return r0;
    }, env);
  }

  // F25364
  function make25364(env) {
    return H.capture(function fn25364(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      r19 = env;
      r20 = H.scope(env);
      r6 = arg1;
      r20[0] = r6;
      r3 = env.p;
      r16 = r3[0];
      r15 = r3[1];
      r4 = r15[15];
      r1 = void 0;
      r4 = Reflect.apply(r16, r1, [r4]);
      r5 = r4.duplicateGroupTag;
      r21 = r19[11];
      r4 = r21.models;
      r22 = Reflect.apply(r5, r1, [r6, r4]);
      r17 = r3[12];
      r5 = r17.jsxs;
      r4 = r3[3];
      r4 = r4.default;
      r4 = r4.Fragment;
      r0 = 0;
      r7 = arg2;
      r2 = r7 > r0;
      r8 = null;
      if (r2) {
        r10 = r17.jsx;
        r7 = r3[4];
        r9 = r7.View;
        r7 = {style: null};
        r11 = r3[15];
        r12 = r11.separator;
        r11 = [];
        r11[0] = r12;
        r12 = {backgroundColor: null};
        r14 = r19[7];
        r14 = r14.border;
        r12.backgroundColor = r14;
        r11[1] = r12;
        r7.style = r11;
        r8 = Reflect.apply(r10, r1, [r9, r7]);
      }
      r7 = [];
      r7[0] = r8;
      r10 = r17.jsxs;
      r12 = r3[4];
      r9 = r12.View;
      r8 = {style: null, children: null};
      r23 = r3[15];
      r11 = r23.modelRow;
      r8.style = r11;
      r18 = r17.jsx;
      r11 = r3[6];
      r14 = r11.default;
      r11 = {provider: null, modelName: null, vendor: null, vendors: null};
      r21 = r21.id;
      r11.provider = r21;
      r21 = r15[15];
      r21 = Reflect.apply(r16, r1, [r21]);
      r21 = r21.stripModelGroup;
      r21 = Reflect.apply(r21, r1, [r6]);
      r11.modelName = r21;
      r21 = r19[29];
      r21 = Reflect.apply(r21, r1, [r6]);
      r11.vendor = r21;
      r21 = r19[28];
      r21 = r21.vendors;
      r11.vendors = r21;
      r14 = Reflect.apply(r18, r1, [r14, r11]);
      r11 = [];
      r11[0] = r14;
      r24 = r17.jsx;
      r3 = r3[10];
      r21 = r3.default;
      r14 = {style: null, numberOfLines: 1, children: null};
      r18 = r23.modelName;
      r25 = [];
      r25[0] = r18;
      r26 = {color: null};
      r18 = r19[7];
      r27 = r18.text;
      r26.color = r27;
      r25[1] = r26;
      r14.style = r25;
      r25 = r15[15];
      r25 = Reflect.apply(r16, r1, [r25]);
      r25 = r25.stripModelGroup;
      r25 = Reflect.apply(r25, r1, [r6]);
      r14.children = r25;
      r14 = Reflect.apply(r24, r1, [r21, r14]);
      r11[1] = r14;
      r13 = null;
      if (r22) {
        r21 = r17.jsx;
        r14 = r3.default;
        r3 = {style: null, numberOfLines: 1, children: null};
        r24 = r23.modelTag;
        r23 = [];
        r23[0] = r24;
        r24 = {color: null, backgroundColor: null};
        r25 = r18.textMuted;
        r24.color = r25;
        r25 = r18.innerBlockBg;
        r24.backgroundColor = r25;
        r23[1] = r24;
        r3.style = r23;
        r3.children = r22;
        r13 = Reflect.apply(r21, r1, [r14, r3]);
      }
      r3 = {children: null};
      r11[2] = r13;
      r14 = r17.jsx;
      r13 = r12.Pressable;
      r12 = {hitSlop: 6, style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
      r21 = make33131(r19);
      r12.style = r21;
      r20 = make33132(r20);
      r12.onPress = r20;
      r20 = r19[6];
      r19 = "common.delete";
      r19 = Reflect.apply(r20, r1, [r19]);
      r12.accessibilityLabel = r19;
      r17 = r17.jsx;
      r15 = r15[24];
      r15 = Reflect.apply(r16, r1, [r15]);
      r16 = r15.IconCloseOutline16;
      r15 = {size: 12, color: null};
      r18 = r18.textMuted;
      r15.color = r18;
      r15 = Reflect.apply(r17, r1, [r16, r15]);
      r12.children = r15;
      r12 = Reflect.apply(r14, r1, [r13, r12]);
      r11[3] = r12;
      r8.children = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r7[1] = r8;
      r3.children = r7;
      r3 = Reflect.apply(r5, r1, [r4, r3, r6]);
      return r3;
    }, env);
  }

  // F25365 · onChangeText
  function make25365(env) {
    return H.capture(function onChangeText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[30];
      if (!(typeof r4 === "function")) {
        r7 = "Trying to call a non-function";
        r4 = H.invalid(r7);
      }
      r5 = r3[17];
      r6 = r5.current;
      r2 = null;
      if (!(r6 == r2)) {
        r4 = r6.abort;
        r4 = Reflect.apply(r4, r6, []);
      }
      r4 = arg1;
      r5.current = r2;
      r5 = r3[14];
      r1 = false;
      r0 = void 0;
      r5 = Reflect.apply(r5, r0, [r1]);
      r6 = r3[15];
      r5 = "";
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r3[13];
      r5 = Reflect.apply(r5, r0, [r2]);
      r3 = r3[19];
      r3 = Reflect.apply(r3, r0, [r4]);
      return r0;
    }, env);
  }

  // F25366 · onChangeText
  function make25366(env) {
    return H.capture(function onChangeText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[30];
      if (!(typeof r4 === "function")) {
        r7 = "Trying to call a non-function";
        r4 = H.invalid(r7);
      }
      r5 = r3[17];
      r6 = r5.current;
      r2 = null;
      if (!(r6 == r2)) {
        r4 = r6.abort;
        r4 = Reflect.apply(r4, r6, []);
      }
      r4 = arg1;
      r5.current = r2;
      r5 = r3[14];
      r1 = false;
      r0 = void 0;
      r5 = Reflect.apply(r5, r0, [r1]);
      r6 = r3[15];
      r5 = "";
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r3[13];
      r5 = Reflect.apply(r5, r0, [r2]);
      r3 = r3[16];
      r3 = Reflect.apply(r3, r0, [r4]);
      return r0;
    }, env);
  }

  // F25367 · onPress
  function make25367(env) {
    return H.capture(function onPress() {
      const value = env[44];
      value();
      return void 0;
    }, env);
  }

  // F25368 · onPress
  function make25368(env) {
    return H.capture(function onPress() {
      const value = env[46];
      value();
      return void 0;
    }, env);
  }

  // F25369 · onPress
  function make25369(env) {
    return H.capture(function onPress() {
      const value = env[47];
      value();
      return void 0;
    }, env);
  }

  // F25370 · onBeforeLeave
  function make25370(env) {
    return H.capture(function onBeforeLeave() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = r3[25];
      if (!(r4)) {
        r0 = false;
        return r0;
      }
      r4 = r3[45];
      if (!(typeof r4 === "function")) {
        r7 = "Trying to call a non-function";
        r4 = H.invalid(r7);
      }
      r4 = r3[30];
      if (!(typeof r4 === "function")) {
        r7 = "Trying to call a non-function";
        r4 = H.invalid(r7);
      }
      r4 = r3[17];
      r6 = r4.current;
      r2 = null;
      if (!(r6 == r2)) {
        r5 = r6.abort;
        r5 = Reflect.apply(r5, r6, []);
      }
      r4.current = r2;
      r4 = r3[14];
      r1 = false;
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r1]);
      r5 = r3[15];
      r4 = "";
      r4 = Reflect.apply(r5, r0, [r4]);
      r4 = r3[13];
      r3 = Reflect.apply(r4, r0, [r2]);
      r3 = "cancelled";
      r3 = Reflect.apply(r4, r0, [r3]);
      r0 = true;
      return r0;
    }, env);
  }

  // F33110
  function make33110(env) {
    return H.capture(function fn33110(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F33111
  function make33111(env) {
    return H.capture(function fn33111() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r1 = r1[17];
      r3 = r1.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.abort;
        r2 = Reflect.apply(r2, r3, []);
      }
      r1.current = r0;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F33112
  function make33112(env) {
    return H.capture(function fn33112(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r2 = env;
      r3 = r2[0];
      r0 = r4 === r3;
      if (!(r0)) {
        r2 = env.p;
        r5 = r2[0];
        r2 = r2[1];
        r2 = r2[15];
        r1 = void 0;
        r2 = Reflect.apply(r5, r1, [r2]);
        r2 = r2.stripModelGroup;
        r2 = Reflect.apply(r2, r1, [r4]);
        r0 = r2 === r3;
      }
      return r0;
    }, env);
  }

  // F33113 · note
  function make33113(env) {
    return H.capture(function note(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = arg1;
      r1 = env.p.p;
      r4 = r1[0];
      r2 = r1[1];
      r1 = r2[18];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r3 = r1.identifyVendor;
      r1 = {modelName: null, model: null, providerName: null, provider: null};
      r5 = r2[15];
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.stripModelGroup;
      r5 = Reflect.apply(r5, r0, [r7]);
      r1.modelName = r5;
      r1.model = r7;
      r5 = env.p;
      r5 = r5[11];
      r6 = r5.name;
      r1.providerName = r6;
      r5 = r5.id;
      r1.provider = r5;
      r3 = Reflect.apply(r3, r0, [r1]);
      if (!(r3)) {
        return r0;
      }
      r1 = env;
      r6 = r1[1];
      r5 = r6.set;
      r5 = Reflect.apply(r5, r6, [r7, r3]);
      r2 = r2[18];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.vendorLogoOf;
      r2 = Reflect.apply(r2, r0, [r3]);
      if (r2) {
        r1 = r1[0];
        r1[r3] = r2;
      }
      return r0;
    }, env);
  }

  // F33114
  function make33114(env) {
    return H.capture(function fn33114(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const value3 = env[1];
      H.own(value, value2, value3, true);
      return value;
    }, env);
  }

  // F33115
  function make33115(env) {
    return H.capture(function fn33115(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[3];
      const get_providerId = value2.providerId;
      H.own(value, "providerId", get_providerId);
      const get_baseUrl = value2.baseUrl;
      H.own(value, "baseUrl", get_baseUrl);
      const get_protocol = value2.protocol;
      H.own(value, "protocol", get_protocol);
      return value;
    }, env);
  }

  // F33116
  function make33116(env) {
    return H.capture(function fn33116(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r4 = r3.labelKey;
      r2 = env.p;
      r2 = r2[33];
      r0 = r4 === r2;
      if (r0) {
        r2 = env;
        r3 = r3.protocol;
        r2 = r2[0];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F33117
  function make33117(env) {
    return H.capture(function fn33117(arg1) {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r3 = arg1;
      r5 = r3.labelKey;
      r4 = r2[0];
      r0 = r5 === r4;
      if (r0) {
        r3 = r3.protocol;
        r2 = r2[1];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F33118
  function make33118(env) {
    return H.capture(function fn33118(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[2];
      const get_protocol = value2.protocol;
      H.own(value, "protocol", get_protocol);
      return value;
    }, env);
  }

  // F33119
  function make33119(env) {
    return H.capture(function fn33119(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      H.own(value, "protocol", value2);
      return value;
    }, env);
  }

  // F33120 · onChange
  function make33120(env) {
    return H.capture(function onChange(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = r4[31];
      if (!(typeof r3 === "function")) {
        r8 = "Trying to call a non-function";
        r3 = H.invalid(r8);
      }
      r5 = arg1;
      r3 = H.scope(null);
      r6 = "models";
      r3[0] = r6;
      r3[1] = r5;
      r5 = r4[30];
      if (!(typeof r5 === "function")) {
        r8 = "Trying to call a non-function";
        r5 = H.invalid(r8);
      }
      r5 = r4[17];
      r7 = r5.current;
      r2 = null;
      if (!(r7 == r2)) {
        r6 = r7.abort;
        r6 = Reflect.apply(r6, r7, []);
      }
      r5.current = r2;
      r5 = r4[14];
      r1 = false;
      r0 = void 0;
      r5 = Reflect.apply(r5, r0, [r1]);
      r6 = r4[15];
      r5 = "";
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r4[13];
      r5 = Reflect.apply(r5, r0, [r2]);
      r4 = r4[12];
      r3 = make33114(r3);
      r3 = Reflect.apply(r4, r0, [r3]);
      return r0;
    }, env);
  }

  // F33121
  function make33121(env) {
    return H.capture(function fn33121() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37094(scope));
    }, env);
  }

  // F33122 · testConnection
  function make33122(env) {
    return H.capture(function testConnection() {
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

  // F33123
  function make33123(env) {
    return H.capture(function fn33123() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[5] = 0;
      scope[4] = 0;
      return H.generator(make37095(scope));
    }, env);
  }

  // F33124 · save
  function make33124(env) {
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

  // F33125
  function make33125(env) {
    return H.capture(function fn33125() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make37096(scope));
    }, env);
  }

  // F33126 · remove
  function make33126(env) {
    return H.capture(function remove() {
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

  // F33127 · onPress
  function make33127(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env.p;
            r4 = r3[43];
            r5 = env;
            r5 = r5[0];
            r5 = r5.protocol;
            if (typeof r4 === "function") { block = 38; continue; }
            r11 = "Trying to call a non-function";
            r4 = H.invalid(r11);
          case 38:
            r6 = H.scope(null);
            r6[0] = r5;
            r4 = r3[38];
            r1 = false;
            r0 = void 0;
            r4 = Reflect.apply(r4, r0, [r1]);
            r4 = r3[32];
            if (!r4) { block = 75; continue; }
            r4 = r3[33];
            if (r4) { block = 175; continue; }
          case 75:
            r7 = r3[30];
            if (typeof r7 === "function") { block = 97; continue; }
            r11 = "Trying to call a non-function";
            r7 = H.invalid(r11);
          case 97:
            r7 = r3[17];
            r9 = r7.current;
            r2 = null;
            if (r9 == r2) { block = 122; continue; }
            r8 = r9.abort;
            r8 = Reflect.apply(r8, r9, []);
          case 122:
            r7.current = r2;
            r7 = r3[14];
            r7 = Reflect.apply(r7, r0, [r1]);
            r8 = r3[15];
            r7 = "";
            r7 = Reflect.apply(r8, r0, [r7]);
            r7 = r3[13];
            r7 = Reflect.apply(r7, r0, [r2]);
            r7 = r3[12];
            r6 = make33119(r6);
            r6 = Reflect.apply(r7, r0, [r6]);
            block = 185; continue;
          case 175:
            r3 = r3[41];
            r2 = Reflect.apply(r3, r0, [r4, r5]);
          case 185:
            return r0;
        }
      }
    }, env);
  }

  // F33128 · style
  function make33128(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r0 = r0[40];
      r2 = r0.item;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r1 = {opacity: 0.7};
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F33129 · onPress
  function make33129(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env.p;
      r3 = r2[42];
      r4 = env;
      r4 = r4[0];
      if (!(typeof r3 === "function")) {
        r8 = "Trying to call a non-function";
        r3 = H.invalid(r8);
      }
      r3 = r2[39];
      r1 = false;
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r1]);
      r5 = r2[32];
      if (r5) {
        r3 = r2.p;
        r3 = r3[14];
        r5 = Reflect.apply(r3, r0, [r5, r4]);
        r3 = r2[41];
        r6 = r5.includes;
        r2 = r2[35];
        r6 = Reflect.apply(r6, r5, [r2]);
        if (!(r6)) {
          r2 = r5[0];
        }
        r1 = Reflect.apply(r3, r0, [r4, r2]);
      }
      return r0;
    }, env);
  }

  // F33130 · style
  function make33130(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r0 = r0[40];
      r2 = r0.item;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r1 = {opacity: 0.7};
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F33131 · style
  function make33131(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = r1.pressed;
      r3 = env.p;
      r1 = r3[15];
      r4 = r1.removeButton;
      r1 = [];
      r1[0] = r4;
      r4 = {backgroundColor: null};
      r5 = env;
      r5 = r5[7];
      r5 = r5.surface;
      r4.backgroundColor = r5;
      r1[1] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[23];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[2] = r2;
      return r1;
    }, env);
  }

  // F33132 · onPress
  function make33132(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env.p;
      r3 = r4[31];
      r5 = r4[11];
      r7 = r5.models;
      r6 = r7.filter;
      r5 = env;
      r5 = make37097(r5);
      r5 = Reflect.apply(r6, r7, [r5]);
      if (!(typeof r3 === "function")) {
        r8 = "Trying to call a non-function";
        r3 = H.invalid(r8);
      }
      r3 = H.scope(null);
      r6 = "models";
      r3[0] = r6;
      r3[1] = r5;
      r5 = r4[30];
      if (!(typeof r5 === "function")) {
        r8 = "Trying to call a non-function";
        r5 = H.invalid(r8);
      }
      r5 = r4[17];
      r7 = r5.current;
      r2 = null;
      if (!(r7 == r2)) {
        r6 = r7.abort;
        r6 = Reflect.apply(r6, r7, []);
      }
      r5.current = r2;
      r5 = r4[14];
      r1 = false;
      r0 = void 0;
      r5 = Reflect.apply(r5, r0, [r1]);
      r6 = r4[15];
      r5 = "";
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r4[13];
      r5 = Reflect.apply(r5, r0, [r2]);
      r4 = r4[12];
      r3 = make33114(r3);
      r3 = Reflect.apply(r4, r0, [r3]);
      return r0;
    }, env);
  }

  // F37094 · ?anon_0_
  function make37094(env) {
    return H.capture(function fn37094() {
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
              if (r0 === r4) { block = 905; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = globalThis;
              r14 = true;
              r13 = void 0;
              r12 = "";
              r11 = null;
              r10 = env.p;
              r9 = r10.p;
              r8 = false;
              if (r17 === r7) { block = 871; continue; }
            case 65:
              handler = 836;
              r2 = r4;
              r1[5] = r4;
              r17 = r1[4];
              if (r16 === r17) { block = 535; continue; }
              if (r5 === r17) { block = 466; continue; }
              if (r3 === r5) { block = 457; continue; }
              if (r3 === r4) { block = 378; continue; }
              r17 = r1[0];
              r18 = r1[1];
              r17[1] = r0;
              r18 = r18.p;
              r18 = r18[17];
              r18 = r18.current;
              r17 = r17[0];
              if (!(r18 === r17)) { block = 299; continue; }
              r17 = r1[0];
              r17 = r17[1];
              r19 = r17.ok;
              r17 = r1[0];
              r18 = r1[1];
              r18 = r18.p;
              if (r19) { block = 188; continue; }
              r20 = r18[13];
              r19 = r17[1];
              r19 = r19.reason;
              r19 = Reflect.apply(r20, r13, [r19]);
              block = 220; continue;
            case 188:
              handler = 836;
              r20 = r18[15];
              r19 = r17[1];
              r19 = r19.value;
              r19 = Reflect.apply(r20, r13, [r19]);
              r18 = r18[12];
              r17 = make38464(r17);
              r17 = Reflect.apply(r18, r13, [r17]);
            case 220:
              handler = 836;
              r1[3] = r16;
              r17 = r1[0];
              r18 = r1[1];
              r18 = r18.p;
              r18 = r18[17];
              r18 = r18.current;
              r17 = r17[0];
              if (!(r18 === r17)) { block = 280; continue; }
              r17 = r1[1];
              r17 = r17.p;
              r18 = r17[17];
              r18.current = r11;
              r17 = r17[14];
              r17 = Reflect.apply(r17, r13, [r8]);
            case 280:
              handler = 836;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 299:
              handler = 836;
              r1[3] = r16;
              r17 = r1[0];
              r18 = r1[1];
              r18 = r18.p;
              r18 = r18[17];
              r18 = r18.current;
              r17 = r17[0];
              if (!(r18 === r17)) { block = 359; continue; }
              r17 = r1[1];
              r17 = r17.p;
              r18 = r17[17];
              r18.current = r11;
              r17 = r17[14];
              r17 = Reflect.apply(r17, r13, [r8]);
            case 359:
              handler = 836;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 378:
              handler = 836;
              r1[3] = r16;
              r17 = r1[0];
              r18 = r1[1];
              r18 = r18.p;
              r18 = r18[17];
              r18 = r18.current;
              r17 = r17[0];
              if (!(r18 === r17)) { block = 438; continue; }
              r17 = r1[1];
              r17 = r17.p;
              r18 = r17[17];
              r18.current = r11;
              r17 = r17[14];
              r17 = Reflect.apply(r17, r13, [r8]);
            case 438:
              handler = 836;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 457:
              handler = 836;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 466:
              handler = 836;
              r18 = r1[0];
              r19 = r1[1];
              r17 = r1[2];
              r6 = r17;
              r1[3] = r16;
              r19 = r19.p;
              r19 = r19[17];
              r19 = r19.current;
              r18 = r18[0];
              if (!(r19 === r18)) { block = 533; continue; }
              r18 = r1[1];
              r18 = r18.p;
              r19 = r18[17];
              r19.current = r11;
              r18 = r18[14];
              r18 = Reflect.apply(r18, r13, [r8]);
            case 533:
              handler = 836;
              throw r17;
            case 535:
              handler = 836;
              if (r3 === r5) { block = 827; continue; }
              if (r3 === r4) { block = 808; continue; }
              r1[1] = r10;
              r17 = H.scope(null);
              r1[0] = r17;
              r17[0] = r13;
              r17[1] = r13;
              r18 = r9[17];
              r18 = r18.current;
              if (r18) { block = 789; continue; }
              r18 = H.globalValue("AbortController");
              r19 = void 0;
              r23 = r19;
              r18 = Reflect.construct(r18, []);
              r19 = H.isObject(r18) ? r18 : r19;
              r17[0] = r19;
              r17 = r9[17];
              r17.current = r19;
              r17 = r9[14];
              r17 = Reflect.apply(r17, r13, [r14]);
              r17 = r9[15];
              r17 = Reflect.apply(r17, r13, [r12]);
              r17 = r9[13];
              r17 = Reflect.apply(r17, r13, [r11]);
              r1[3] = r5;
              r17 = r10.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[17];
              r17 = Reflect.apply(r18, r13, [r17]);
              r18 = r17.testLocalChannelConnection;
              r17 = {baseUrl: null, apiKey: null, sessionId: null, protocol: null, model: null, signal: null};
              r20 = r9[11];
              r21 = r20.baseUrl;
              r17.baseUrl = r21;
              r21 = r20.apiKey;
              r17.apiKey = r21;
              r21 = r20.id;
              r17.sessionId = r21;
              r20 = r20.protocol;
              r17.protocol = r20;
              r21 = r9[27];
              r20 = r9[26];
              r20 = Reflect.apply(r21, r13, [r20]);
              r17.model = r20;
              r19 = r19.signal;
              r17.signal = r19;
              r18 = Reflect.apply(r18, r13, [r17]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 789:
              handler = 836;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 808:
              handler = 836;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 827:
              handler = 836;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 836:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[2] = r17;
              r17 = r1[3];
              if (r16 === r17) { block = 862; continue; }
              r1[4] = r5;
              block = 65; continue;
            case 862:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 871:
              handler = -1;
              if (r3 === r5) { block = 903; continue; }
              if (r3 === r4) { block = 891; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 891:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 903:
              handler = -1;
              throw r0;
            case 905:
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

  // F37095 · ?anon_0_
  function make37095(env) {
    return H.capture(function fn37095() {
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
              if (r0 === r4) { block = 830; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = void 0;
              r13 = true;
              r12 = env.p;
              r11 = r12.p;
              r10 = false;
              r9 = "settings.localAgent.saveFailed";
              r8 = "settings.localAgent.saved";
              if (r16 === r7) { block = 796; continue; }
            case 65:
              handler = 748;
              r2 = r4;
              r1[5] = r4;
              r16 = r1[2];
              if (r15 === r16) { block = 399; continue; }
              if (r5 === r16) { block = 369; continue; }
              if (r4 === r16) { block = 263; continue; }
              if (r3 === r5) { block = 254; continue; }
              if (r3 === r4) { block = 214; continue; }
              r16 = r1[1];
              r17 = r16.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[22];
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r17.showToast;
              r17 = {text: null, tone: "success"};
              r16 = r16.p;
              r19 = r16[6];
              r19 = Reflect.apply(r19, r14, [r8]);
              r17.text = r19;
              r17 = Reflect.apply(r18, r14, [r17]);
              r16 = r16[1];
              r16 = Reflect.apply(r16, r14, []);
              r1[4] = r15;
              r16 = r1[1];
              r16 = r16.p;
              r16 = r16[21];
              r16 = Reflect.apply(r16, r14, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: true, done: true};
              return r16;
            case 214:
              handler = 748;
              r1[4] = r15;
              r16 = r1[1];
              r16 = r16.p;
              r16 = r16[21];
              r16 = Reflect.apply(r16, r14, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 254:
              handler = 748;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 263:
              handler = 748;
              r18 = r1[1];
              r1[4] = r5;
              r16 = r18.p.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[22];
              r16 = Reflect.apply(r17, r14, [r16]);
              r17 = r16.showToast;
              r16 = {text: null, tone: "warn"};
              r18 = r18.p;
              r18 = r18[6];
              r18 = Reflect.apply(r18, r14, [r9]);
              r16.text = r18;
              r16 = Reflect.apply(r17, r14, [r16]);
              r1[4] = r15;
              r16 = r1[1];
              r16 = r16.p;
              r16 = r16[21];
              r16 = Reflect.apply(r16, r14, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: false, done: true};
              return r16;
            case 369:
              handler = 748;
              r17 = r1[1];
              r16 = r1[3];
              r6 = r16;
              r1[4] = r15;
              r17 = r17.p;
              r17 = r17[21];
              r17 = Reflect.apply(r17, r14, [r10]);
              throw r16;
            case 399:
              handler = 748;
              if (r3 === r5) { block = 739; continue; }
              if (r3 === r4) { block = 720; continue; }
              r1[1] = r12;
              r16 = r11[20];
              if (r16) { block = 701; continue; }
              r16 = r11[24];
              if (!r16) { block = 701; continue; }
              r16 = r11[25];
              if (r16) { block = 701; continue; }
              r16 = r11[21];
              r16 = Reflect.apply(r16, r14, [r13]);
              r1[4] = r4;
              r17 = r11[18];
              r16 = r17.trim;
              r19 = Reflect.apply(r16, r17, []);
              if (!r19) { block = 550; continue; }
              r18 = r11[11];
              r17 = r18.models;
              r16 = r17.includes;
              r16 = Reflect.apply(r16, r17, [r19]);
              if (r16) { block = 550; continue; }
              r1[0] = r15;
              r22 = r18.models;
              r16 = [];
              r21 = r1[0];
              r23 = r16;
              r17 = H.append(r23, r22, r21);
              r1[0] = r17;
              H.own(r16, r17, r19, true);
              r17 = r1[0];
              r17 = r17 + r5;
              r1[0] = r17;
              r19 = r16;
              block = 563; continue;
            case 550:
              handler = 748;
              r17 = r11[11];
              r19 = r17.models;
              r18 = r17;
            case 563:
              handler = 748;
              r16 = r12.p.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[15];
              r16 = Reflect.apply(r17, r14, [r16]);
              r17 = r16.saveAgentChannel;
              r16 = {};
              r23 = r16;
              r22 = r18;
              r20 = H.spread(r23, r22);
              H.own(r16, "models", r19);
              r20 = r18.name;
              r19 = r20.trim;
              r19 = Reflect.apply(r19, r20, []);
              H.own(r16, "name", r19);
              r20 = r18.baseUrl;
              r19 = r20.trim;
              r19 = Reflect.apply(r19, r20, []);
              H.own(r16, "baseUrl", r19);
              r19 = r18.apiKey;
              r18 = r19.trim;
              r18 = Reflect.apply(r18, r19, []);
              H.own(r16, "apiKey", r18);
              r17 = Reflect.apply(r17, r14, [r16]);
              r1[2] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 701:
              handler = 748;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: false, done: true};
              return r16;
            case 720:
              handler = 748;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 739:
              handler = 748;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 748:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[3] = r16;
              r16 = r1[4];
              if (r15 === r16) { block = 787; continue; }
              if (r5 === r16) { block = 778; continue; }
              r1[2] = r4;
              block = 65; continue;
            case 778:
              handler = -1;
              r1[2] = r5;
              block = 65; continue;
            case 787:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 796:
              handler = -1;
              if (r3 === r5) { block = 828; continue; }
              if (r3 === r4) { block = 816; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 816:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 828:
              handler = -1;
              throw r0;
            case 830:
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

  // F37096 · ?anon_0_
  function make37096(env) {
    return H.capture(function fn37096() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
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
              if (r0 === r4) { block = 801; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r20 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 0;
              r18 = "settings.localAgent.deleteChannelMessage";
              r17 = void 0;
              r16 = "common.delete";
              r15 = "settings.localAgent.deleteChannelTitle";
              r14 = env.p;
              r13 = r14.p;
              r12 = false;
              r11 = true;
              r10 = 4;
              r9 = "localAgentChat.common.deleteFailed";
              r8 = "settings.localAgent.deleted";
              if (r20 === r7) { block = 767; continue; }
            case 80:
              handler = 719;
              r2 = r4;
              r1[4] = r4;
              r20 = r1[1];
              if (r19 === r20) { block = 530; continue; }
              if (r5 === r20) { block = 500; continue; }
              if (r4 === r20) { block = 358; continue; }
              if (r7 === r20) { block = 252; continue; }
              if (r3 === r5) { block = 243; continue; }
              if (r3 === r4) { block = 203; continue; }
              r20 = r1[0];
              r21 = r20.p.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[22];
              r21 = Reflect.apply(r22, r17, [r21]);
              r22 = r21.showToast;
              r21 = {text: null, tone: "success"};
              r20 = r20.p;
              r23 = r20[6];
              r23 = Reflect.apply(r23, r17, [r8]);
              r21.text = r23;
              r21 = Reflect.apply(r22, r17, [r21]);
              r20 = r20[1];
              r20 = Reflect.apply(r20, r17, []);
              r1[3] = r5;
              block = 318; continue;
            case 203:
              handler = 719;
              r1[3] = r19;
              r20 = r1[0];
              r20 = r20.p;
              r20 = r20[21];
              r20 = Reflect.apply(r20, r17, [r12]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 243:
              handler = 719;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 252:
              handler = 719;
              r22 = r1[0];
              r1[3] = r5;
              r20 = r22.p.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[22];
              r20 = Reflect.apply(r21, r17, [r20]);
              r21 = r20.showToast;
              r20 = {text: null, tone: "warn"};
              r22 = r22.p;
              r22 = r22[6];
              r22 = Reflect.apply(r22, r17, [r9]);
              r20.text = r22;
              r20 = Reflect.apply(r21, r17, [r20]);
            case 318:
              handler = 719;
              r1[3] = r19;
              r20 = r1[0];
              r20 = r20.p;
              r20 = r20[21];
              r20 = Reflect.apply(r20, r17, [r12]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 358:
              handler = 719;
              if (r3 === r5) { block = 491; continue; }
              if (r3 === r4) { block = 472; continue; }
              if (!r0) { block = 672; continue; }
              r20 = r1[0];
              r20 = r20.p;
              r20 = r20[21];
              r20 = Reflect.apply(r20, r17, [r11]);
              r20 = r1[0];
              r1[3] = r4;
              r21 = r20.p.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[15];
              r21 = Reflect.apply(r22, r17, [r21]);
              r21 = r21.deleteAgentChannel;
              r20 = r20.p;
              r20 = r20[11];
              r20 = r20.id;
              r21 = Reflect.apply(r21, r17, [r20]);
              r1[1] = r10;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 472:
              handler = 719;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 491:
              handler = 719;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 500:
              handler = 719;
              r21 = r1[0];
              r20 = r1[2];
              r6 = r20;
              r1[3] = r19;
              r21 = r21.p;
              r21 = r21[21];
              r21 = Reflect.apply(r21, r17, [r12]);
              throw r20;
            case 530:
              handler = 719;
              if (r3 === r5) { block = 710; continue; }
              if (r3 === r4) { block = 691; continue; }
              r1[0] = r14;
              r20 = r13[20];
              if (r20) { block = 672; continue; }
              r21 = r13[9];
              r20 = {title: null, message: null, confirmText: null, destructive: true};
              r22 = r13[6];
              r22 = Reflect.apply(r22, r17, [r15]);
              r20.title = r22;
              r23 = r13[6];
              r22 = r13[11];
              r24 = r22.name;
              if (r24) { block = 607; continue; }
              r22 = r13[11];
              r24 = r22.baseUrl;
            case 607:
              handler = 719;
              r22 = {name: null};
              r22.name = r24;
              r22 = Reflect.apply(r23, r17, [r18, r22]);
              r20.message = r22;
              r22 = r13[6];
              r22 = Reflect.apply(r22, r17, [r16]);
              r20.confirmText = r22;
              r21 = Reflect.apply(r21, r17, [r20]);
              r1[1] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 672:
              handler = 719;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 691:
              handler = 719;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 710:
              handler = 719;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 719:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[2] = r20;
              r20 = r1[3];
              if (r19 === r20) { block = 758; continue; }
              if (r5 === r20) { block = 749; continue; }
              r1[1] = r7;
              block = 80; continue;
            case 749:
              handler = -1;
              r1[1] = r5;
              block = 80; continue;
            case 758:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 767:
              handler = -1;
              if (r3 === r5) { block = 799; continue; }
              if (r3 === r4) { block = 787; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 787:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 799:
              handler = -1;
              throw r0;
            case 801:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37097
  function make37097(env) {
    return H.capture(function fn37097(arg1) {
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  // F38464
  function make38464(env) {
    return H.capture(function fn38464(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = arg1;
      r5 = r3.models;
      r2 = r5.includes;
      r1 = r4[1];
      r1 = r1.value;
      r2 = Reflect.apply(r2, r5, [r1]);
      r1 = r3;
      if (!(r2)) {
        r2 = {};
        r8 = r2;
        r7 = r3;
        r5 = H.spread(r8, r7);
        r7 = r3.models;
        r3 = [];
        r6 = 0;
        r8 = r3;
        r0 = H.append(r8, r7, r6);
        r4 = r4[1];
        r4 = r4.value;
        H.own(r3, r0, r4, true);
        H.own(r2, "models", r3);
        r1 = r2;
      }
      return r1;
    }, env);
  }

  return make2080(void 0);
};
