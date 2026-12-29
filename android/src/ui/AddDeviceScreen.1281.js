// Metro 1281 · AddDeviceScreen
module.exports = function(H) {
  // F1282
  function make1282(env) {
    return H.capture(function module1281(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[20] = make9808(scope);
      scope[21] = make9810(void 0);
      scope[22] = make9811(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make9809(scope);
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
      const value30 = dependencies[0];
      const imported20 = metroRequire(value30);
      const get_default10 = imported20.default;
      const value31 = dependencies[12];
      const imported21 = metroRequire(value31);
      const value32 = Reflect.apply(get_default10, imported20, [imported21]);
      scope[12] = value32;
      const value33 = dependencies[0];
      const imported22 = metroRequire(value33);
      const get_default11 = imported22.default;
      const value34 = dependencies[13];
      const imported23 = metroRequire(value34);
      const value35 = Reflect.apply(get_default11, imported22, [imported23]);
      scope[13] = value35;
      const value36 = dependencies[0];
      const imported24 = metroRequire(value36);
      const get_default12 = imported24.default;
      const value37 = dependencies[14];
      const imported25 = metroRequire(value37);
      Reflect.apply(get_default12, imported24, [imported25]);
      const value38 = dependencies[0];
      const imported26 = metroRequire(value38);
      const get_default13 = imported26.default;
      const value39 = dependencies[15];
      const imported27 = metroRequire(value39);
      const value40 = Reflect.apply(get_default13, imported26, [imported27]);
      scope[14] = value40;
      const value41 = dependencies[0];
      const imported28 = metroRequire(value41);
      const get_default14 = imported28.default;
      const value42 = dependencies[16];
      const imported29 = metroRequire(value42);
      const value43 = Reflect.apply(get_default14, imported28, [imported29]);
      scope[15] = value43;
      const value44 = dependencies[0];
      const imported30 = metroRequire(value44);
      const get_default15 = imported30.default;
      const value45 = dependencies[17];
      const imported31 = metroRequire(value45);
      const value46 = Reflect.apply(get_default15, imported30, [imported31]);
      scope[16] = value46;
      const value47 = dependencies[0];
      const imported32 = metroRequire(value47);
      const get_default16 = imported32.default;
      const value48 = dependencies[18];
      const imported33 = metroRequire(value48);
      const value49 = Reflect.apply(get_default16, imported32, [imported33]);
      scope[17] = value49;
      const value50 = dependencies[19];
      const imported34 = metroRequire(value50);
      scope[18] = imported34;
      scope[19] = make9812(void 0);
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value51 = {flex: null, container: null, setupEntry: null, setupEntryText: null, setupEntryTitle: null, setupEntryHint: null, deviceList: null, sectionTitle: null, deviceRow: null, dragHandle: null, dragDot: null, deviceBody: null, deviceMain: null, deviceTopLine: null, nameLine: null, rightControls: null, remarkButton: null, platformIcon: null, deviceName: null, deviceStatusLine: null, stateLine: null, deviceState: null, deviceActions: null, deviceActionsFullRow: null, fullWidthActions: null, fullWidthActionButton: null, actionButton: null, actionButtonText: null, deleteButton: null, emptyCard: null, emptyTitle: null, emptyHint: null, modalBackdrop: null, remarkModal: null, modalTitle: null, modalDeviceName: null, modalInput: null, modalActions: null, modalButton: null, modalButtonText: null};
      const value52 = {flex: 1};
      value51.flex = value52;
      const value53 = {flexGrow: 1, padding: 16, paddingBottom: 32};
      value51.container = value53;
      const value54 = {flexDirection: "row", alignItems: "center", gap: 12, borderRadius: 16, borderCurve: "continuous", borderWidth: null, paddingHorizontal: 16, paddingVertical: 14, marginBottom: 18};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value54.borderWidth = get_hairlineWidth;
      value51.setupEntry = value54;
      const value55 = {flex: 1, minWidth: 0};
      value51.setupEntryText = value55;
      const value56 = {fontSize: 16, fontWeight: "700"};
      value51.setupEntryTitle = value56;
      const value57 = {marginTop: 3, fontSize: 12, lineHeight: 18};
      value51.setupEntryHint = value57;
      const value58 = {marginBottom: 22};
      value51.deviceList = value58;
      const value59 = {fontSize: 16, fontWeight: "700", marginBottom: 12};
      value51.sectionTitle = value59;
      const value60 = {flexDirection: "row", flexWrap: "wrap", alignItems: "stretch", borderRadius: 16, borderCurve: "continuous", borderWidth: null, padding: 16, marginBottom: 10};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value60.borderWidth = get_hairlineWidth2;
      value51.deviceRow = value60;
      const value61 = {width: 24, marginRight: 6, alignItems: "center", justifyContent: "center"};
      value51.dragHandle = value61;
      const value62 = {width: 3, height: 3, borderRadius: 1.5, marginVertical: 2};
      value51.dragDot = value62;
      const value63 = {flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: 8};
      value51.deviceBody = value63;
      const value64 = {flex: 1, minWidth: 0};
      value51.deviceMain = value64;
      const value65 = {flexDirection: "row", alignItems: "center", gap: 6, minWidth: 0};
      value51.deviceTopLine = value65;
      const value66 = {flexDirection: "row", alignItems: "center", gap: 6, flexShrink: 1, minWidth: 0};
      value51.nameLine = value66;
      const value67 = {flexDirection: "row", alignItems: "center", gap: 12, flexShrink: 0, marginLeft: 4};
      value51.rightControls = value67;
      const value68 = {paddingVertical: 2};
      value51.remarkButton = value68;
      const value69 = {width: 40, height: 40, borderRadius: 12, borderCurve: "continuous", alignItems: "center", justifyContent: "center"};
      value51.platformIcon = value69;
      const value70 = {fontSize: 16, fontWeight: "700", flexShrink: 1, minWidth: 0};
      value51.deviceName = value70;
      const value71 = {flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 8, marginTop: 2, minWidth: 0};
      value51.deviceStatusLine = value71;
      const value72 = {flexDirection: "row", alignItems: "center", minWidth: 0, flexShrink: 1};
      value51.stateLine = value72;
      const value73 = {flexShrink: 1, fontSize: 12, lineHeight: 18};
      value51.deviceState = value73;
      const value74 = {flexDirection: "row", alignItems: "center", gap: 10, flexShrink: 1, minWidth: 0};
      value51.deviceActions = value74;
      const value75 = {width: "100%", marginTop: 2};
      value51.deviceActionsFullRow = value75;
      const value76 = {flexShrink: 1, minWidth: 0, maxWidth: "100%"};
      value51.fullWidthActions = value76;
      const value77 = {flexShrink: 1, minWidth: 0};
      value51.fullWidthActionButton = value77;
      const value78 = {flexDirection: "row", alignItems: "center", gap: 5};
      value51.actionButton = value78;
      const value79 = {fontSize: 13, fontWeight: "600", flexShrink: 1, minWidth: 0};
      value51.actionButtonText = value79;
      const value80 = {paddingVertical: 2};
      value51.deleteButton = value80;
      const value81 = {borderRadius: 16, borderCurve: "continuous", borderWidth: null, padding: 18};
      const get_StyleSheet4 = imported5.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value81.borderWidth = get_hairlineWidth3;
      value51.emptyCard = value81;
      const value82 = {fontSize: 15, fontWeight: "600"};
      value51.emptyTitle = value82;
      const value83 = {fontSize: 13, lineHeight: 19, marginTop: 6};
      value51.emptyHint = value83;
      const value84 = {flex: 1, backgroundColor: "rgba(0,0,0,0.55)", alignItems: "center", justifyContent: "center", padding: 24};
      value51.modalBackdrop = value84;
      const value85 = {width: "100%", maxWidth: 420, borderRadius: 16, borderCurve: "continuous", padding: 20};
      value51.remarkModal = value85;
      const value86 = {fontSize: 18, fontWeight: "700"};
      value51.modalTitle = value86;
      const value87 = {fontSize: 13, marginTop: 6};
      value51.modalDeviceName = value87;
      const value88 = {borderWidth: null, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 11, fontSize: 15, marginTop: 16};
      const get_StyleSheet5 = imported5.StyleSheet;
      const get_hairlineWidth4 = get_StyleSheet5.hairlineWidth;
      value88.borderWidth = get_hairlineWidth4;
      value51.modalInput = value88;
      const value89 = {flexDirection: "row", justifyContent: "flex-end", gap: 10, marginTop: 18};
      value51.modalActions = value89;
      const value90 = {minWidth: 76, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 9, alignItems: "center"};
      value51.modalButton = value90;
      const value91 = {fontSize: 14, fontWeight: "600"};
      value51.modalButtonText = value91;
      const value92 = Reflect.apply(get_create, get_StyleSheet, [value51]);
      scope[23] = value92;
      return void 0;
    }, env);
  }

  // F9808 · DeviceEnabledSwitch
  function make9808(env) {
    return H.capture(function DeviceEnabledSwitch(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r7 = H.scope(null);
            r11 = arg1;
            r8 = r5[0];
            r4 = r5[1];
            r6 = r4[20];
            r1 = void 0;
            r6 = Reflect.apply(r8, r1, [r6]);
            r6 = r6.c;
            r0 = 13;
            r6 = Reflect.apply(r6, r1, [r0]);
            r13 = r11.enabled;
            r10 = r11.label;
            r9 = r11.onCommit;
            r7[0] = r9;
            r12 = r11.onError;
            r11 = r6[0];
            if (!(r11 === r9)) { block = 84; continue; }
            r11 = r6[1];
            block = 135; continue;
          case 84:
            r7 = H.scope(r7);
            r14 = r5[2];
            r15 = r14.default;
            r14 = make31560(r7);
            r14 = Reflect.apply(r15, r1, [r14]);
            r7[0] = r14;
            r7 = make31561(r7);
            r0 = 0;
            r6[r0] = r9;
            r0 = 1;
            r6[r0] = r7;
            r11 = r7;
          case 135:
            r7 = r6[2];
            if (!(r7 === r13)) { block = 165; continue; }
            r7 = r6[3];
            if (!(r7 === r12)) { block = 165; continue; }
            r7 = r6[4];
            if (!(r7 === r11)) { block = 165; continue; }
            r7 = r6[5];
            block = 218; continue;
          case 165:
            r9 = {value: null, commit: null, onError: null};
            r9.value = r13;
            r9.commit = r11;
            r9.onError = r12;
            r0 = 2;
            r6[r0] = r13;
            r0 = 3;
            r6[r0] = r12;
            r0 = 4;
            r6[r0] = r11;
            r0 = 5;
            r6[r0] = r9;
            r7 = r9;
          case 218:
            r4 = r4[21];
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.useOptimisticToggle;
            r7 = Reflect.apply(r4, r1, [r7]);
            r8 = r7;
            r4 = H.begin(r8);
            r7 = r8;
            step = H.next(r4); if (step) { r9 = step.value; } else { r4 = r9 = void 0; };
            r7 = r4;
            r2 = r7 === r1;
            r7 = void 0;
            if (r2) { block = 266; continue; }
            r7 = r9;
          case 266:
            r9 = void 0;
            if (r2) { block = 296; continue; }
            step = H.next(r4); if (step) { r8 = step.value; } else { r4 = r8 = void 0; };
            r11 = r4;
            r3 = r11 === r1;
            r9 = void 0;
            r2 = r3;
            if (r3) { block = 296; continue; }
            r9 = r8;
            r2 = r3;
          case 296:
            if (r2) { block = 302; continue; }
            H.close(r4, false);
          case 302:
            r4 = r6[6];
            if (!(r4 === r10)) { block = 324; continue; }
            r4 = r6[7];
            if (!(r4 === r7)) { block = 324; continue; }
            r8 = r6[8];
            block = 353; continue;
          case 324:
            r4 = Reflect.apply(r10, r1, [r7]);
            r0 = 6;
            r6[r0] = r10;
            r0 = 7;
            r6[r0] = r7;
            r0 = 8;
            r6[r0] = r4;
            r8 = r4;
          case 353:
            r4 = r6[9];
            if (!(r4 === r9)) { block = 383; continue; }
            r4 = r6[10];
            if (!(r4 === r8)) { block = 383; continue; }
            r4 = r6[11];
            if (!(r4 === r7)) { block = 383; continue; }
            r4 = r6[12];
            block = 460; continue;
          case 383:
            r10 = r5[18];
            r11 = r10.jsx;
            r5 = r5[6];
            r10 = r5.default;
            r5 = {compact: true, value: null, onValueChange: null, accessibilityLabel: null};
            r5.value = r7;
            r5.onValueChange = r9;
            r5.accessibilityLabel = r8;
            r5 = Reflect.apply(r11, r1, [r10, r5]);
            r0 = 9;
            r6[r0] = r9;
            r0 = 10;
            r6[r0] = r8;
            r0 = 11;
            r6[r0] = r7;
            r0 = 12;
            r6[r0] = r5;
            r4 = r5;
          case 460:
            return r4;
        }
      }
    }, env);
  }

  // F9809 · AddDeviceScreen
  function make9809(env) {
    return H.capture(function AddDeviceScreen(arg1) {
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
            r18 = env;
            r26 = H.scope(env);
            r8 = arg1;
            r22 = r18[0];
            r21 = r18[1];
            r9 = r21[20];
            r2 = void 0;
            r9 = Reflect.apply(r22, r2, [r9]);
            r9 = r9.c;
            r0 = 218;
            r10 = Reflect.apply(r9, r2, [r0]);
            r13 = r8.onPaired;
            r26[0] = r13;
            r31 = r8.onBack;
            r9 = r8.devices;
            r38 = r8.onRenameDevice;
            r26[1] = r38;
            r39 = r8.onDeleteDevice;
            r26[2] = r39;
            r37 = r8.onToggleDevice;
            r26[3] = r37;
            r35 = r8.onReorderDevice;
            r26[4] = r35;
            r11 = r8.onNetworkModeChanged;
            r26[5] = r11;
            r49 = r8.deviceApis;
            r26[6] = r49;
            r47 = r8.onResetCredentials;
            r8 = r10[0];
            if (!(r8 === r9)) { block = 143; continue; }
            r19 = r10[1];
            block = 170; continue;
          case 143:
            r8 = r9;
            if (!(r8 === r2)) { block = 154; continue; }
            r8 = [];
          case 154:
            r0 = 0;
            r10[r0] = r9;
            r0 = 1;
            r10[r0] = r8;
            r19 = r8;
          case 170:
            r26[7] = r19;
            r8 = r21[22];
            r8 = Reflect.apply(r22, r2, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r2, []);
            r15 = r8.colors;
            r26[8] = r15;
            r8 = r21[23];
            r8 = Reflect.apply(r22, r2, [r8]);
            r8 = r8.useT;
            r14 = Reflect.apply(r8, r2, []);
            r26[9] = r14;
            r8 = r21[23];
            r8 = Reflect.apply(r22, r2, [r8]);
            r8 = r8.useLanguage;
            r30 = Reflect.apply(r8, r2, []);
            r9 = r18[4];
            r8 = r9.useWindowDimensions;
            r8 = Reflect.apply(r8, r2, []);
            r23 = r8.fontScale;
            r8 = r21[24];
            r8 = Reflect.apply(r22, r2, [r8]);
            r8 = r8.useTextScale;
            r20 = Reflect.apply(r8, r2, []);
            r8 = r21[25];
            r8 = Reflect.apply(r22, r2, [r8]);
            r8 = r8.useDialog;
            r8 = Reflect.apply(r8, r2, []);
            r29 = r8.confirm;
            r26[10] = r29;
            r40 = r8.notice;
            r26[11] = r40;
            r27 = r18[3];
            r8 = r27.useState;
            r5 = false;
            r12 = Reflect.apply(r8, r2, [r5]);
            r17 = r12;
            r8 = H.begin(r17);
            r12 = r17;
            step = H.next(r8); if (step) { r16 = step.value; } else { r8 = r16 = void 0; };
            r12 = r8;
            r3 = r12 === r2;
            r12 = void 0;
            if (r3) { block = 364; continue; }
            r12 = r16;
          case 364:
            r16 = void 0;
            if (r3) { block = 394; continue; }
            step = H.next(r8); if (step) { r17 = step.value; } else { r8 = r17 = void 0; };
            r24 = r8;
            r4 = r24 === r2;
            r16 = void 0;
            r3 = r4;
            if (r4) { block = 394; continue; }
            r16 = r17;
            r3 = r4;
          case 394:
            r26[12] = r16;
            if (r3) { block = 404; continue; }
            H.close(r8, false);
          case 404:
            r8 = r27.useState;
            r16 = Reflect.apply(r8, r2, [r5]);
            r17 = r16;
            r8 = H.begin(r17);
            r16 = r17;
            step = H.next(r8); if (step) { r16 = step.value; } else { r8 = r16 = void 0; };
            r24 = r8;
            r3 = r24 === r2;
            r25 = void 0;
            if (r3) { block = 442; continue; }
            r25 = r16;
          case 442:
            r16 = void 0;
            if (r3) { block = 472; continue; }
            step = H.next(r8); if (step) { r17 = step.value; } else { r8 = r17 = void 0; };
            r24 = r8;
            r4 = r24 === r2;
            r16 = void 0;
            r3 = r4;
            if (r4) { block = 472; continue; }
            r16 = r17;
            r3 = r4;
          case 472:
            r26[13] = r16;
            if (r3) { block = 482; continue; }
            H.close(r8, false);
          case 482:
            r8 = r27.useState;
            r16 = Reflect.apply(r8, r2, [r5]);
            r17 = r16;
            r8 = H.begin(r17);
            r16 = r17;
            step = H.next(r8); if (step) { r16 = step.value; } else { r8 = r16 = void 0; };
            r24 = r8;
            r3 = r24 === r2;
            r34 = void 0;
            if (r3) { block = 520; continue; }
            r34 = r16;
          case 520:
            r16 = void 0;
            if (r3) { block = 550; continue; }
            step = H.next(r8); if (step) { r17 = step.value; } else { r8 = r17 = void 0; };
            r24 = r8;
            r4 = r24 === r2;
            r16 = void 0;
            r3 = r4;
            if (r4) { block = 550; continue; }
            r16 = r17;
            r3 = r4;
          case 550:
            r26[14] = r16;
            if (r3) { block = 560; continue; }
            H.close(r8, false);
          case 560:
            r16 = r10[2];
            r24 = globalThis;
            r17 = H.globalValue("Symbol");
            r8 = r17.for;
            r28 = "react.memo_cache_sentinel";
            r8 = Reflect.apply(r8, r17, [r28]);
            if (r16 === r8) { block = 596; continue; }
            r52 = r10[2];
            block = 611; continue;
          case 596:
            r8 = make22197(r26);
            r0 = 2;
            r10[r0] = r8;
            r52 = r8;
          case 611:
            r8 = H.globalValue("Boolean");
            r48 = Reflect.apply(r8, r2, [r35]);
            if (!r48) { block = 637; continue; }
            r8 = r19.length;
            r0 = 1;
            r48 = r8 > r0;
          case 637:
            r26[15] = r48;
            r16 = r10[3];
            r17 = H.globalValue("Symbol");
            r8 = r17.for;
            r8 = Reflect.apply(r8, r17, [r28]);
            if (r16 === r8) { block = 671; continue; }
            r16 = r10[3];
            block = 691; continue;
          case 671:
            r8 = {key: "", width: 0};
            r0 = 3;
            r10[r0] = r8;
            r16 = r8;
          case 691:
            r8 = r27.useState;
            r8 = Reflect.apply(r8, r2, [r16]);
            r32 = r8;
            r16 = H.begin(r32);
            r8 = r32;
            step = H.next(r16); if (step) { r17 = step.value; } else { r16 = r17 = void 0; };
            r8 = r16;
            r3 = r8 === r2;
            r8 = void 0;
            if (r3) { block = 729; continue; }
            r8 = r17;
          case 729:
            r17 = void 0;
            if (r3) { block = 759; continue; }
            step = H.next(r16); if (step) { r32 = step.value; } else { r16 = r32 = void 0; };
            r33 = r16;
            r4 = r33 === r2;
            r17 = void 0;
            r3 = r4;
            if (r4) { block = 759; continue; }
            r17 = r32;
            r3 = r4;
          case 759:
            r26[16] = r17;
            if (r3) { block = 769; continue; }
            H.close(r16, false);
          case 769:
            r16 = H.globalValue("HermesInternal");
            r17 = r16.concat;
            r16 = ":";
            r33 = "";
            r67 = r33;
            r66 = r30;
            r65 = r16;
            r64 = r23;
            r63 = r16;
            r62 = r20;
            r51 = Reflect.apply(r17, r67, [r66, r65, r64, r63, r62]);
            r26[17] = r51;
            r17 = r8.key;
            r0 = 0;
            r16 = 0;
            if (!(r17 === r51)) { block = 832; continue; }
            r16 = r8.width;
          case 832:
            r8 = r10[4];
            if (!(r8 === r51)) { block = 846; continue; }
            r41 = r10[5];
            block = 868; continue;
          case 846:
            r8 = make22198(r26);
            r1 = 4;
            r10[r1] = r51;
            r1 = 5;
            r10[r1] = r8;
            r41 = r8;
          case 868:
            r26[18] = r41;
            r17 = r10[6];
            r20 = H.globalValue("Symbol");
            r8 = r20.for;
            r8 = Reflect.apply(r8, r20, [r28]);
            if (r17 === r8) { block = 902; continue; }
            r17 = r10[6];
            block = 936; continue;
          case 902:
            r8 = {key: "", widths: null};
            r20 = [0];
            r8.widths = r20;
            r1 = 6;
            r10[r1] = r8;
            r17 = r8;
          case 936:
            r8 = r27.useState;
            r8 = Reflect.apply(r8, r2, [r17]);
            r23 = r8;
            r17 = H.begin(r23);
            r8 = r23;
            step = H.next(r17); if (step) { r20 = step.value; } else { r17 = r20 = void 0; };
            r8 = r17;
            r3 = r8 === r2;
            r8 = void 0;
            if (r3) { block = 974; continue; }
            r8 = r20;
          case 974:
            r20 = void 0;
            if (r3) { block = 1004; continue; }
            step = H.next(r17); if (step) { r23 = step.value; } else { r17 = r23 = void 0; };
            r30 = r17;
            r4 = r30 === r2;
            r20 = void 0;
            r3 = r4;
            if (r4) { block = 1004; continue; }
            r20 = r23;
            r3 = r4;
          case 1004:
            r26[19] = r20;
            if (r3) { block = 1014; continue; }
            H.close(r17, false);
          case 1014:
            r4 = r16 > r0;
            if (!r4) { block = 1030; continue; }
            r17 = r8.key;
            r4 = r17 === r51;
          case 1030:
            if (!r4) { block = 1047; continue; }
            r8 = r8.widths;
            r8 = r8[0];
            r4 = r8 > r16;
          case 1047:
            r26[20] = r4;
            r8 = r10[7];
            if (!(r8 === r51)) { block = 1073; continue; }
            r8 = r10[8];
            if (!(r8 === r4)) { block = 1073; continue; }
            r44 = r10[9];
            block = 1102; continue;
          case 1073:
            r8 = make22199(r26);
            r1 = 7;
            r10[r1] = r51;
            r1 = 8;
            r10[r1] = r4;
            r1 = 9;
            r10[r1] = r8;
            r44 = r8;
          case 1102:
            r26[21] = r44;
            r8 = r10[10];
            if (!(r8 === r19)) { block = 1120; continue; }
            r16 = r10[11];
            block = 1142; continue;
          case 1120:
            r8 = make22200(r26);
            r1 = 10;
            r10[r1] = r19;
            r1 = 11;
            r10[r1] = r8;
            r16 = r8;
          case 1142:
            r8 = r27.useState;
            r16 = Reflect.apply(r8, r2, [r16]);
            r20 = r16;
            r8 = H.begin(r20);
            r16 = r20;
            step = H.next(r8); if (step) { r16 = step.value; } else { r8 = r16 = void 0; };
            r17 = r8;
            r3 = r17 === r2;
            r17 = void 0;
            if (r3) { block = 1180; continue; }
            r17 = r16;
          case 1180:
            r26[22] = r17;
            r16 = void 0;
            if (r3) { block = 1214; continue; }
            step = H.next(r8); if (step) { r20 = step.value; } else { r8 = r20 = void 0; };
            r23 = r8;
            r6 = r23 === r2;
            r16 = void 0;
            r3 = r6;
            if (r6) { block = 1214; continue; }
            r16 = r20;
            r3 = r6;
          case 1214:
            r26[23] = r16;
            if (r3) { block = 1224; continue; }
            H.close(r8, false);
          case 1224:
            r8 = r27.useState;
            r3 = null;
            r16 = Reflect.apply(r8, r2, [r3]);
            r23 = r16;
            r8 = H.begin(r23);
            r16 = r23;
            step = H.next(r8); if (step) { r16 = step.value; } else { r8 = r16 = void 0; };
            r20 = r8;
            r6 = r20 === r2;
            r20 = void 0;
            if (r6) { block = 1264; continue; }
            r20 = r16;
          case 1264:
            r26[24] = r20;
            r16 = void 0;
            if (r6) { block = 1298; continue; }
            step = H.next(r8); if (step) { r23 = step.value; } else { r8 = r23 = void 0; };
            r30 = r8;
            r7 = r30 === r2;
            r16 = void 0;
            r6 = r7;
            if (r7) { block = 1298; continue; }
            r16 = r23;
            r6 = r7;
          case 1298:
            r26[25] = r16;
            if (r6) { block = 1308; continue; }
            H.close(r8, false);
          case 1308:
            r8 = r27.useState;
            r16 = Reflect.apply(r8, r2, [r5]);
            r30 = r16;
            r8 = H.begin(r30);
            r16 = r30;
            step = H.next(r8); if (step) { r23 = step.value; } else { r8 = r23 = void 0; };
            r16 = r8;
            r5 = r16 === r2;
            r16 = void 0;
            if (r5) { block = 1346; continue; }
            r16 = r23;
          case 1346:
            r23 = void 0;
            if (r5) { block = 1376; continue; }
            step = H.next(r8); if (step) { r30 = step.value; } else { r8 = r30 = void 0; };
            r32 = r8;
            r6 = r32 === r2;
            r23 = void 0;
            r5 = r6;
            if (r6) { block = 1376; continue; }
            r23 = r30;
            r5 = r6;
          case 1376:
            r26[26] = r23;
            if (r5) { block = 1386; continue; }
            H.close(r8, false);
          case 1386:
            r8 = r21[26];
            r8 = Reflect.apply(r22, r2, [r8]);
            r8 = r8.useHardwareBack;
            r8 = Reflect.apply(r8, r2, [r31]);
            r8 = r27.useState;
            r8 = Reflect.apply(r8, r2, [r3]);
            r32 = r8;
            r23 = H.begin(r32);
            r8 = r32;
            step = H.next(r23); if (step) { r30 = step.value; } else { r23 = r30 = void 0; };
            r8 = r23;
            r5 = r8 === r2;
            r8 = void 0;
            if (r5) { block = 1444; continue; }
            r8 = r30;
          case 1444:
            r26[27] = r8;
            r30 = void 0;
            if (r5) { block = 1478; continue; }
            step = H.next(r23); if (step) { r32 = step.value; } else { r23 = r32 = void 0; };
            r36 = r23;
            r6 = r36 === r2;
            r30 = void 0;
            r5 = r6;
            if (r6) { block = 1478; continue; }
            r30 = r32;
            r5 = r6;
          case 1478:
            r26[28] = r30;
            if (r5) { block = 1488; continue; }
            H.close(r23, false);
          case 1488:
            r23 = r27.useState;
            r32 = Reflect.apply(r23, r2, [r33]);
            r30 = r32;
            r23 = H.begin(r30);
            r32 = r30;
            step = H.next(r23); if (step) { r32 = step.value; } else { r23 = r32 = void 0; };
            r36 = r23;
            r5 = r36 === r2;
            r43 = void 0;
            if (r5) { block = 1526; continue; }
            r43 = r32;
          case 1526:
            r26[29] = r43;
            r46 = void 0;
            if (r5) { block = 1560; continue; }
            step = H.next(r23); if (step) { r30 = step.value; } else { r23 = r30 = void 0; };
            r32 = r23;
            r6 = r32 === r2;
            r46 = void 0;
            r5 = r6;
            if (r6) { block = 1560; continue; }
            r46 = r30;
            r5 = r6;
          case 1560:
            r26[30] = r46;
            if (r5) { block = 1570; continue; }
            H.close(r23, false);
          case 1570:
            r23 = r10[12];
            if (!(r23 === r19)) { block = 1588; continue; }
            r32 = r10[13];
            r30 = r10[14];
            block = 1628; continue;
          case 1588:
            r36 = make22201(r26);
            r23 = [];
            r23[0] = r19;
            r1 = 12;
            r10[r1] = r19;
            r1 = 13;
            r10[r1] = r23;
            r1 = 14;
            r10[r1] = r36;
            r30 = r36;
            r32 = r23;
          case 1628:
            r23 = r27.useEffect;
            r23 = Reflect.apply(r23, r2, [r30, r32]);
            r23 = r10[15];
            if (!(r23 === r29)) { block = 1669; continue; }
            r23 = r10[16];
            if (!(r23 === r39)) { block = 1669; continue; }
            r23 = r10[17];
            if (!(r23 === r14)) { block = 1669; continue; }
            r50 = r10[18];
            block = 1705; continue;
          case 1669:
            r23 = make22202(r26);
            r1 = 15;
            r10[r1] = r29;
            r1 = 16;
            r10[r1] = r39;
            r1 = 17;
            r10[r1] = r14;
            r1 = 18;
            r10[r1] = r23;
            r50 = r23;
          case 1705:
            r26[31] = r50;
            r23 = r10[19];
            if (!(r23 === r17)) { block = 1723; continue; }
            r36 = r10[20];
            block = 1745; continue;
          case 1723:
            r23 = make22203(r26);
            r1 = 19;
            r10[r1] = r17;
            r1 = 20;
            r10[r1] = r23;
            r36 = r23;
          case 1745:
            r26[32] = r36;
            r23 = r10[21];
            if (!(r23 === r8)) { block = 1803; continue; }
            r23 = r10[22];
            if (!(r23 === r43)) { block = 1803; continue; }
            r23 = r10[23];
            if (!(r23 === r40)) { block = 1803; continue; }
            r23 = r10[24];
            if (!(r23 === r38)) { block = 1803; continue; }
            r23 = r10[25];
            if (!(r23 === r17)) { block = 1803; continue; }
            r23 = r10[26];
            if (!(r23 === r14)) { block = 1803; continue; }
            r42 = r10[27];
            block = 1890; continue;
          case 1803:
            r30 = H.scope(r26);
            r23 = make31565(r30);
            r29 = r18[2];
            r32 = r29.default;
            r29 = make31566(r30);
            r29 = Reflect.apply(r32, r2, [r29]);
            r30[0] = r29;
            r1 = 21;
            r10[r1] = r8;
            r1 = 22;
            r10[r1] = r43;
            r1 = 23;
            r10[r1] = r40;
            r1 = 24;
            r10[r1] = r38;
            r1 = 25;
            r10[r1] = r17;
            r1 = 26;
            r10[r1] = r14;
            r1 = 27;
            r10[r1] = r23;
            r42 = r23;
          case 1890:
            r26[33] = r42;
            r29 = H.scope(r26);
            r29[0] = r2;
            r32 = r18[2];
            r30 = r32.default;
            r23 = make31568(r29);
            r23 = Reflect.apply(r30, r2, [r23]);
            r29[0] = r23;
            r23 = r10[28];
            if (!(r23 === r49)) { block = 1950; continue; }
            r23 = r10[29];
            if (!(r23 === r20)) { block = 1950; continue; }
            r23 = r10[30];
            block = 2001; continue;
          case 1950:
            r30 = void 0;
            if (!r20) { block = 1977; continue; }
            r5 = r49 == r3;
            r45 = void 0;
            if (r5) { block = 1974; continue; }
            r53 = r49.get;
            r45 = Reflect.apply(r53, r49, [r20]);
          case 1974:
            r30 = r45;
          case 1977:
            r1 = 28;
            r10[r1] = r49;
            r1 = 29;
            r10[r1] = r20;
            r1 = 30;
            r10[r1] = r30;
            r23 = r30;
          case 2001:
            r26[34] = r23;
            r30 = r10[31];
            if (!(r30 === r51)) { block = 2257; continue; }
            r30 = r10[32];
            if (!(r30 === r4)) { block = 2257; continue; }
            r30 = r10[33];
            if (!(r30 === r48)) { block = 2257; continue; }
            r45 = r10[34];
            r30 = r15.border;
            if (!(r45 === r30)) { block = 2257; continue; }
            r45 = r10[35];
            r30 = r15.cardBg;
            if (!(r45 === r30)) { block = 2257; continue; }
            r45 = r10[36];
            r30 = r15.error;
            if (!(r45 === r30)) { block = 2257; continue; }
            r45 = r10[37];
            r30 = r15.primary;
            if (!(r45 === r30)) { block = 2257; continue; }
            r45 = r10[38];
            r30 = r15.surface;
            if (!(r45 === r30)) { block = 2257; continue; }
            r45 = r10[39];
            r30 = r15.text;
            if (!(r45 === r30)) { block = 2257; continue; }
            r45 = r10[40];
            r30 = r15.textMuted;
            if (!(r45 === r30)) { block = 2257; continue; }
            r45 = r10[41];
            r30 = r15.textSecondary;
            if (!(r45 === r30)) { block = 2257; continue; }
            r30 = r10[42];
            if (!(r30 === r50)) { block = 2257; continue; }
            r30 = r10[43];
            if (!(r30 === r49)) { block = 2257; continue; }
            r30 = r10[44];
            if (!(r30 === r44)) { block = 2257; continue; }
            r30 = r10[45];
            if (!(r30 === r41)) { block = 2257; continue; }
            r30 = r10[46];
            if (!(r30 === r40)) { block = 2257; continue; }
            r30 = r10[47];
            if (!(r30 === r39)) { block = 2257; continue; }
            r30 = r10[48];
            if (!(r30 === r38)) { block = 2257; continue; }
            r30 = r10[49];
            if (!(r30 === r37)) { block = 2257; continue; }
            r30 = r10[50];
            if (!(r30 === r36)) { block = 2257; continue; }
            r30 = r10[51];
            if (!(r30 === r17)) { block = 2257; continue; }
            r30 = r10[52];
            if (!(r30 === r14)) { block = 2257; continue; }
            r45 = r10[53];
            block = 2466; continue;
          case 2257:
            r30 = make22204(r26);
            r1 = 31;
            r10[r1] = r51;
            r1 = 32;
            r10[r1] = r4;
            r1 = 33;
            r10[r1] = r48;
            r51 = r15.border;
            r1 = 34;
            r10[r1] = r51;
            r51 = r15.cardBg;
            r1 = 35;
            r10[r1] = r51;
            r51 = r15.error;
            r1 = 36;
            r10[r1] = r51;
            r51 = r15.primary;
            r1 = 37;
            r10[r1] = r51;
            r51 = r15.surface;
            r1 = 38;
            r10[r1] = r51;
            r51 = r15.text;
            r1 = 39;
            r10[r1] = r51;
            r51 = r15.textMuted;
            r1 = 40;
            r10[r1] = r51;
            r51 = r15.textSecondary;
            r1 = 41;
            r10[r1] = r51;
            r1 = 42;
            r10[r1] = r50;
            r1 = 43;
            r10[r1] = r49;
            r1 = 44;
            r10[r1] = r44;
            r1 = 45;
            r10[r1] = r41;
            r1 = 46;
            r10[r1] = r40;
            r1 = 47;
            r10[r1] = r39;
            r1 = 48;
            r10[r1] = r38;
            r1 = 49;
            r10[r1] = r37;
            r1 = 50;
            r10[r1] = r36;
            r1 = 51;
            r10[r1] = r17;
            r1 = 52;
            r10[r1] = r14;
            r1 = 53;
            r10[r1] = r30;
            r45 = r30;
          case 2466:
            r30 = r27.useRef;
            r51 = Reflect.apply(r30, r2, [r3]);
            r26[35] = r51;
            r27 = r27.useState;
            r27 = Reflect.apply(r27, r2, [r3]);
            r36 = r27;
            r30 = H.begin(r36);
            r27 = r36;
            step = H.next(r30); if (step) { r37 = step.value; } else { r30 = r37 = void 0; };
            r27 = r30;
            r4 = r27 === r2;
            r27 = void 0;
            if (r4) { block = 2518; continue; }
            r27 = r37;
          case 2518:
            r40 = void 0;
            if (r4) { block = 2548; continue; }
            step = H.next(r30); if (step) { r36 = step.value; } else { r30 = r36 = void 0; };
            r37 = r30;
            r5 = r37 === r2;
            r40 = void 0;
            r4 = r5;
            if (r5) { block = 2548; continue; }
            r40 = r36;
            r4 = r5;
          case 2548:
            if (r4) { block = 2554; continue; }
            H.close(r30, false);
          case 2554:
            r26[36] = r40;
            r36 = r10[54];
            r37 = H.globalValue("Symbol");
            r30 = r37.for;
            r30 = Reflect.apply(r30, r37, [r28]);
            if (r36 === r30) { block = 2588; continue; }
            r30 = r10[54];
            block = 2603; continue;
          case 2588:
            r36 = make22205(r26);
            r1 = 54;
            r10[r1] = r36;
            r30 = r36;
          case 2603:
            r26[37] = r30;
            r30 = r10[55];
            if (!(r30 === r14)) { block = 2621; continue; }
            r30 = r10[56];
            block = 2647; continue;
          case 2621:
            r36 = "devices.title";
            r36 = Reflect.apply(r14, r2, [r36]);
            r1 = 55;
            r10[r1] = r14;
            r1 = 56;
            r10[r1] = r36;
            r30 = r36;
          case 2647:
            r37 = r10[57];
            r38 = H.globalValue("Symbol");
            r36 = r38.for;
            r36 = Reflect.apply(r36, r38, [r28]);
            if (r37 === r36) { block = 2677; continue; }
            r38 = r10[57];
            block = 2754; continue;
          case 2677:
            r36 = r18[18];
            r41 = r36.jsx;
            r36 = r21[34];
            r36 = Reflect.apply(r22, r2, [r36]);
            r39 = r36.AddDeviceMenu;
            r37 = {onScan: null, onPickAlbum: null};
            r36 = make22206(r26);
            r37.onScan = r36;
            r36 = make22207(r26);
            r37.onPickAlbum = r36;
            r36 = "add";
            r37 = Reflect.apply(r41, r2, [r39, r37, r36]);
            r36 = [];
            r36[0] = r37;
            r1 = 57;
            r10[r1] = r36;
            r38 = r36;
          case 2754:
            r4 = !r34;
            r36 = r10[58];
            r34 = r19.length;
            if (!(r36 === r34)) { block = 2776; continue; }
            r41 = r10[59];
            block = 2835; continue;
          case 2776:
            r36 = r19.length;
            r34 = null;
            if (!(r36 === r0)) { block = 2813; continue; }
            r36 = r18[18];
            r39 = r36.jsx;
            r36 = r18[10];
            r37 = r36.default;
            r36 = {};
            r34 = Reflect.apply(r39, r2, [r37, r36]);
          case 2813:
            r36 = r19.length;
            r1 = 58;
            r10[r1] = r36;
            r1 = 59;
            r10[r1] = r34;
            r41 = r34;
          case 2835:
            r36 = r10[60];
            r34 = r15.border;
            if (!(r36 === r34)) { block = 2927; continue; }
            r36 = r10[61];
            r34 = r15.cardBg;
            if (!(r36 === r34)) { block = 2927; continue; }
            r36 = r10[62];
            r34 = r15.text;
            if (!(r36 === r34)) { block = 2927; continue; }
            r36 = r10[63];
            r34 = r15.textMuted;
            if (!(r36 === r34)) { block = 2927; continue; }
            r36 = r10[64];
            r34 = r15.textSecondary;
            if (!(r36 === r34)) { block = 2927; continue; }
            r36 = r10[65];
            r34 = r19.length;
            if (!(r36 === r34)) { block = 2927; continue; }
            r34 = r10[66];
            if (!(r34 === r14)) { block = 2927; continue; }
            r39 = r10[67];
            block = 3015; continue;
          case 2927:
            r34 = r15.border;
            r1 = 60;
            r10[r1] = r34;
            r34 = r15.cardBg;
            r1 = 61;
            r10[r1] = r34;
            r34 = r15.text;
            r1 = 62;
            r10[r1] = r34;
            r34 = r15.textMuted;
            r1 = 63;
            r10[r1] = r34;
            r34 = r15.textSecondary;
            r1 = 64;
            r10[r1] = r34;
            r34 = r19.length;
            r1 = 65;
            r10[r1] = r34;
            r1 = 66;
            r10[r1] = r14;
            r1 = 67;
            r10[r1] = r3;
            r39 = null;
          case 3015:
            r36 = r10[68];
            r34 = r15.text;
            if (!(r36 === r34)) { block = 3034; continue; }
            r37 = r10[69];
            block = 3093; continue;
          case 3034:
            r34 = r18[23];
            r36 = r34.sectionTitle;
            r34 = [];
            r34[0] = r36;
            r36 = {color: null};
            r44 = r15.text;
            r36.color = r44;
            r34[1] = r36;
            r36 = r15.text;
            r1 = 68;
            r10[r1] = r36;
            r1 = 69;
            r10[r1] = r34;
            r37 = r34;
          case 3093:
            r34 = r10[70];
            if (!(r34 === r14)) { block = 3107; continue; }
            r36 = r10[71];
            block = 3133; continue;
          case 3107:
            r34 = "devices.paired.title";
            r34 = Reflect.apply(r14, r2, [r34]);
            r1 = 70;
            r10[r1] = r14;
            r1 = 71;
            r10[r1] = r34;
            r36 = r34;
          case 3133:
            r34 = r10[72];
            if (!(r34 === r37)) { block = 3155; continue; }
            r34 = r10[73];
            if (!(r34 === r36)) { block = 3155; continue; }
            r44 = r10[74];
            block = 3217; continue;
          case 3155:
            r34 = r18[18];
            r50 = r34.jsx;
            r34 = r18[15];
            r49 = r34.default;
            r34 = {style: null, children: null};
            r34.style = r37;
            r34.children = r36;
            r34 = Reflect.apply(r50, r2, [r49, r34]);
            r1 = 72;
            r10[r1] = r37;
            r1 = 73;
            r10[r1] = r36;
            r1 = 74;
            r10[r1] = r34;
            r44 = r34;
          case 3217:
            r36 = r10[75];
            r34 = r15.border;
            if (!(r36 === r34)) { block = 3299; continue; }
            r36 = r10[76];
            r34 = r15.cardBg;
            if (!(r36 === r34)) { block = 3299; continue; }
            r36 = r10[77];
            r34 = r15.text;
            if (!(r36 === r34)) { block = 3299; continue; }
            r36 = r10[78];
            r34 = r15.textSecondary;
            if (!(r36 === r34)) { block = 3299; continue; }
            r36 = r10[79];
            r34 = r19.length;
            if (!(r36 === r34)) { block = 3299; continue; }
            r34 = r10[80];
            if (!(r34 === r14)) { block = 3299; continue; }
            r36 = r10[81];
            block = 3630; continue;
          case 3299:
            r37 = r19.length;
            r34 = null;
            if (!(r37 === r0)) { block = 3553; continue; }
            r55 = r18[18];
            r50 = r55.jsxs;
            r49 = r9.View;
            r37 = {style: null, children: null};
            r57 = r18[23];
            r54 = r57.emptyCard;
            r53 = [];
            r53[0] = r54;
            r54 = {backgroundColor: null, borderColor: null};
            r56 = r15.cardBg;
            r54.backgroundColor = r56;
            r56 = r15.border;
            r54.borderColor = r56;
            r53[1] = r54;
            r37.style = r53;
            r58 = r55.jsx;
            r54 = r18[15];
            r56 = r54.default;
            r53 = {style: null, children: null};
            r60 = r57.emptyTitle;
            r59 = [];
            r59[0] = r60;
            r60 = {color: null};
            r61 = r15.text;
            r60.color = r61;
            r59[1] = r60;
            r53.style = r59;
            r59 = "devices.paired.emptyTitle";
            r59 = Reflect.apply(r14, r2, [r59]);
            r53.children = r59;
            r56 = Reflect.apply(r58, r2, [r56, r53]);
            r53 = [];
            r53[0] = r56;
            r56 = r55.jsx;
            r55 = r54.default;
            r54 = {style: null, children: null};
            r58 = r57.emptyHint;
            r57 = [];
            r57[0] = r58;
            r58 = {color: null};
            r59 = r15.textSecondary;
            r58.color = r59;
            r57[1] = r58;
            r54.style = r57;
            r57 = "devices.paired.emptyHint";
            r57 = Reflect.apply(r14, r2, [r57]);
            r54.children = r57;
            r54 = Reflect.apply(r56, r2, [r55, r54]);
            r53[1] = r54;
            r37.children = r53;
            r34 = Reflect.apply(r50, r2, [r49, r37]);
          case 3553:
            r37 = r15.border;
            r0 = 75;
            r10[r0] = r37;
            r37 = r15.cardBg;
            r0 = 76;
            r10[r0] = r37;
            r37 = r15.text;
            r0 = 77;
            r10[r0] = r37;
            r37 = r15.textSecondary;
            r0 = 78;
            r10[r0] = r37;
            r37 = r19.length;
            r0 = 79;
            r10[r0] = r37;
            r0 = 80;
            r10[r0] = r14;
            r0 = 81;
            r10[r0] = r34;
            r36 = r34;
          case 3630:
            r34 = r10[82];
            if (!(r34 === r35)) { block = 3644; continue; }
            r37 = r10[83];
            block = 3666; continue;
          case 3644:
            r34 = make22208(r26);
            r0 = 82;
            r10[r0] = r35;
            r0 = 83;
            r10[r0] = r34;
            r37 = r34;
          case 3666:
            r34 = r10[84];
            if (!(r34 === r48)) { block = 3704; continue; }
            r34 = r10[85];
            if (!(r34 === r19)) { block = 3704; continue; }
            r34 = r10[86];
            if (!(r34 === r45)) { block = 3704; continue; }
            r34 = r10[87];
            if (!(r34 === r37)) { block = 3704; continue; }
            r35 = r10[88];
            block = 3810; continue;
          case 3704:
            r34 = r18[18];
            r50 = r34.jsx;
            r34 = r21[35];
            r34 = Reflect.apply(r22, r2, [r34]);
            r49 = r34.MeasuredDragList;
            r34 = {items: null, keyOf: null, enabled: null, onDragActiveChange: null, renderRow: null, onCommitOrder: null};
            r34.items = r19;
            r53 = r18[19];
            r34.keyOf = r53;
            r34.enabled = r48;
            r34.onDragActiveChange = r52;
            r34.renderRow = r45;
            r34.onCommitOrder = r37;
            r34 = Reflect.apply(r50, r2, [r49, r34]);
            r0 = 84;
            r10[r0] = r48;
            r0 = 85;
            r10[r0] = r19;
            r0 = 86;
            r10[r0] = r45;
            r0 = 87;
            r10[r0] = r37;
            r0 = 88;
            r10[r0] = r34;
            r35 = r34;
          case 3810:
            r34 = r10[89];
            if (!(r34 === r44)) { block = 3840; continue; }
            r34 = r10[90];
            if (!(r34 === r36)) { block = 3840; continue; }
            r34 = r10[91];
            if (!(r34 === r35)) { block = 3840; continue; }
            r37 = r10[92];
            block = 3931; continue;
          case 3840:
            r34 = r18[18];
            r48 = r34.jsxs;
            r45 = r9.View;
            r34 = {style: null, children: null};
            r49 = r18[23];
            r49 = r49.deviceList;
            r34.style = r49;
            r49 = [];
            r49[0] = r44;
            r49[1] = r36;
            r49[2] = r35;
            r34.children = r49;
            r34 = Reflect.apply(r48, r2, [r45, r34]);
            r0 = 89;
            r10[r0] = r44;
            r0 = 90;
            r10[r0] = r36;
            r0 = 91;
            r10[r0] = r35;
            r0 = 92;
            r10[r0] = r34;
            r37 = r34;
          case 3931:
            r35 = r10[93];
            r36 = H.globalValue("Symbol");
            r34 = r36.for;
            r34 = Reflect.apply(r34, r36, [r28]);
            if (r35 === r34) { block = 3965; continue; }
            r48 = r10[93];
            r45 = r10[94];
            block = 3995; continue;
          case 3965:
            r34 = make22209(r26);
            r35 = make22210(r26);
            r0 = 93;
            r10[r0] = r34;
            r0 = 94;
            r10[r0] = r35;
            r45 = r35;
            r48 = r34;
          case 3995:
            r35 = r10[95];
            r34 = r19.length;
            if (!(r35 === r34)) { block = 4014; continue; }
            r36 = r10[96];
            block = 4087; continue;
          case 4014:
            r34 = r18[18];
            r44 = r34.jsx;
            r34 = r18[9];
            r35 = r34.default;
            r34 = {deviceCount: null, onExport: null, onImport: null};
            r49 = r19.length;
            r34.deviceCount = r49;
            r34.onExport = r48;
            r34.onImport = r45;
            r34 = Reflect.apply(r44, r2, [r35, r34]);
            r35 = r19.length;
            r0 = 95;
            r10[r0] = r35;
            r0 = 96;
            r10[r0] = r34;
            r36 = r34;
          case 4087:
            r34 = r10[97];
            if (!(r34 === r40)) { block = 4109; continue; }
            r45 = r10[98];
            r44 = r10[99];
            r34 = r10[100];
            block = 4161; continue;
          case 4109:
            r35 = make22211(r26);
            r48 = make22212(r26);
            r49 = make22213(r26);
            r0 = 97;
            r10[r0] = r40;
            r0 = 98;
            r10[r0] = r35;
            r0 = 99;
            r10[r0] = r48;
            r0 = 100;
            r10[r0] = r49;
            r34 = r49;
            r44 = r48;
            r45 = r35;
          case 4161:
            r48 = make31567(r29);
            r29 = r10[101];
            if (!(r29 === r48)) { block = 4212; continue; }
            r29 = r10[102];
            if (!(r29 === r47)) { block = 4212; continue; }
            r29 = r10[103];
            if (!(r29 === r45)) { block = 4212; continue; }
            r29 = r10[104];
            if (!(r29 === r44)) { block = 4212; continue; }
            r29 = r10[105];
            if (!(r29 === r34)) { block = 4212; continue; }
            r35 = r10[106];
            block = 4315; continue;
          case 4212:
            r29 = r18[18];
            r50 = r29.jsx;
            r29 = r18[7];
            r49 = r29.default;
            r29 = {formRef: null, onPaired: null, scanEntry: "menu", onResetCredentials: null, onResetDone: null, onScanAccepted: null, onScanFailed: null};
            r29.formRef = r51;
            r29.onPaired = r48;
            r29.onResetCredentials = r47;
            r29.onResetDone = r45;
            r29.onScanAccepted = r44;
            r29.onScanFailed = r34;
            r29 = Reflect.apply(r50, r2, [r49, r29]);
            r0 = 101;
            r10[r0] = r48;
            r0 = 102;
            r10[r0] = r47;
            r0 = 103;
            r10[r0] = r45;
            r0 = 104;
            r10[r0] = r44;
            r0 = 105;
            r10[r0] = r34;
            r0 = 106;
            r10[r0] = r29;
            r35 = r29;
          case 4315:
            r29 = r10[107];
            if (!(r29 === r4)) { block = 4372; continue; }
            r29 = r10[108];
            if (!(r29 === r41)) { block = 4372; continue; }
            r29 = r10[109];
            if (!(r29 === r39)) { block = 4372; continue; }
            r29 = r10[110];
            if (!(r29 === r37)) { block = 4372; continue; }
            r29 = r10[111];
            if (!(r29 === r36)) { block = 4372; continue; }
            r29 = r10[112];
            if (!(r29 === r35)) { block = 4372; continue; }
            r29 = r10[113];
            block = 4501; continue;
          case 4372:
            r34 = r18[18];
            r45 = r34.jsxs;
            r44 = r9.ScrollView;
            r34 = {contentContainerStyle: null, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", scrollEnabled: null, children: null};
            r47 = r18[23];
            r47 = r47.container;
            r34.contentContainerStyle = r47;
            r34.scrollEnabled = r4;
            r47 = [];
            r47[0] = r41;
            r47[1] = r39;
            r47[2] = r37;
            r47[3] = r36;
            r47[4] = r35;
            r34.children = r47;
            r34 = Reflect.apply(r45, r2, [r44, r34]);
            r0 = 107;
            r10[r0] = r4;
            r0 = 108;
            r10[r0] = r41;
            r0 = 109;
            r10[r0] = r39;
            r0 = 110;
            r10[r0] = r37;
            r0 = 111;
            r10[r0] = r36;
            r0 = 112;
            r10[r0] = r35;
            r0 = 113;
            r10[r0] = r34;
            r29 = r34;
          case 4501:
            r4 = r27 == r3;
            r39 = void 0;
            if (r4) { block = 4515; continue; }
            r39 = r27.message;
          case 4515:
            if (!(r39 == r3)) { block = 4522; continue; }
            r39 = r33;
          case 4522:
            r4 = r27 == r3;
            r37 = void 0;
            if (r4) { block = 4537; continue; }
            r37 = r27.branch;
          case 4537:
            if (!(r37 == r3)) { block = 4545; continue; }
            r37 = "lan";
          case 4545:
            r4 = r27 == r3;
            r36 = void 0;
            if (r4) { block = 4560; continue; }
            r36 = r27.scene;
          case 4560:
            r4 = r27 == r3;
            r35 = void 0;
            if (r4) { block = 4575; continue; }
            r35 = r27.credentialStuck;
          case 4575:
            r33 = r10[114];
            if (!(r33 === r40)) { block = 4589; continue; }
            r34 = r10[115];
            block = 4611; continue;
          case 4589:
            r33 = make22214(r26);
            r0 = 114;
            r10[r0] = r40;
            r0 = 115;
            r10[r0] = r33;
            r34 = r33;
          case 4611:
            r40 = r10[116];
            r41 = H.globalValue("Symbol");
            r33 = r41.for;
            r33 = Reflect.apply(r33, r41, [r28]);
            if (r40 === r33) { block = 4645; continue; }
            r45 = r10[116];
            r44 = r10[117];
            block = 4675; continue;
          case 4645:
            r33 = make22215(r26);
            r40 = make22216(r26);
            r0 = 116;
            r10[r0] = r33;
            r0 = 117;
            r10[r0] = r40;
            r44 = r40;
            r45 = r33;
          case 4675:
            r4 = r27 !== r3;
            r27 = r10[118];
            if (!(r27 === r4)) { block = 4733; continue; }
            r27 = r10[119];
            if (!(r27 === r39)) { block = 4733; continue; }
            r27 = r10[120];
            if (!(r27 === r37)) { block = 4733; continue; }
            r27 = r10[121];
            if (!(r27 === r36)) { block = 4733; continue; }
            r27 = r10[122];
            if (!(r27 === r35)) { block = 4733; continue; }
            r27 = r10[123];
            if (!(r27 === r34)) { block = 4733; continue; }
            r27 = r10[124];
            block = 4847; continue;
          case 4733:
            r33 = r18[18];
            r41 = r33.jsx;
            r33 = r18[8];
            r40 = r33.default;
            r33 = {visible: null, error: null, branch: null, scene: null, credentialStuck: null, onClose: null, onRescan: null, onResetCredentials: null};
            r33.visible = r4;
            r33.error = r39;
            r33.branch = r37;
            r33.scene = r36;
            r33.credentialStuck = r35;
            r33.onClose = r34;
            r33.onRescan = r45;
            r33.onResetCredentials = r44;
            r33 = Reflect.apply(r41, r2, [r40, r33]);
            r0 = 118;
            r10[r0] = r4;
            r0 = 119;
            r10[r0] = r39;
            r0 = 120;
            r10[r0] = r37;
            r0 = 121;
            r10[r0] = r36;
            r0 = 122;
            r10[r0] = r35;
            r0 = 123;
            r10[r0] = r34;
            r0 = 124;
            r10[r0] = r33;
            r27 = r33;
          case 4847:
            r4 = !r8;
            r34 = r10[125];
            r35 = H.globalValue("Symbol");
            r33 = r35.for;
            r33 = Reflect.apply(r33, r35, [r28]);
            if (r34 === r33) { block = 4880; continue; }
            r35 = r10[125];
            block = 4895; continue;
          case 4880:
            r33 = make22217(r26);
            r0 = 125;
            r10[r0] = r33;
            r35 = r33;
          case 4895:
            r34 = r10[126];
            r33 = r15.cardBg;
            if (!(r34 === r33)) { block = 4914; continue; }
            r37 = r10[127];
            block = 4973; continue;
          case 4914:
            r33 = r18[23];
            r34 = r33.remarkModal;
            r33 = [];
            r33[0] = r34;
            r34 = {backgroundColor: null};
            r36 = r15.cardBg;
            r34.backgroundColor = r36;
            r33[1] = r34;
            r34 = r15.cardBg;
            r0 = 126;
            r10[r0] = r34;
            r0 = 127;
            r10[r0] = r33;
            r37 = r33;
          case 4973:
            r34 = r10[128];
            r33 = r15.text;
            if (!(r34 === r33)) { block = 4992; continue; }
            r39 = r10[129];
            block = 5051; continue;
          case 4992:
            r33 = r18[23];
            r34 = r33.modalTitle;
            r33 = [];
            r33[0] = r34;
            r34 = {color: null};
            r36 = r15.text;
            r34.color = r36;
            r33[1] = r34;
            r34 = r15.text;
            r0 = 128;
            r10[r0] = r34;
            r0 = 129;
            r10[r0] = r33;
            r39 = r33;
          case 5051:
            r33 = r10[130];
            if (!(r33 === r14)) { block = 5065; continue; }
            r34 = r10[131];
            block = 5091; continue;
          case 5065:
            r33 = "devices.remark.title";
            r33 = Reflect.apply(r14, r2, [r33]);
            r0 = 130;
            r10[r0] = r14;
            r0 = 131;
            r10[r0] = r33;
            r34 = r33;
          case 5091:
            r33 = r10[132];
            if (!(r33 === r39)) { block = 5113; continue; }
            r33 = r10[133];
            if (!(r33 === r34)) { block = 5113; continue; }
            r36 = r10[134];
            block = 5175; continue;
          case 5113:
            r33 = r18[18];
            r41 = r33.jsx;
            r33 = r18[15];
            r40 = r33.default;
            r33 = {style: null, children: null};
            r33.style = r39;
            r33.children = r34;
            r33 = Reflect.apply(r41, r2, [r40, r33]);
            r0 = 132;
            r10[r0] = r39;
            r0 = 133;
            r10[r0] = r34;
            r0 = 134;
            r10[r0] = r33;
            r36 = r33;
          case 5175:
            r34 = r10[135];
            r33 = r15.textSecondary;
            if (!(r34 === r33)) { block = 5194; continue; }
            r39 = r10[136];
            block = 5253; continue;
          case 5194:
            r33 = r18[23];
            r34 = r33.modalDeviceName;
            r33 = [];
            r33[0] = r34;
            r34 = {color: null};
            r40 = r15.textSecondary;
            r34.color = r40;
            r33[1] = r34;
            r34 = r15.textSecondary;
            r0 = 135;
            r10[r0] = r34;
            r0 = 136;
            r10[r0] = r33;
            r39 = r33;
          case 5253:
            r5 = r8 == r3;
            r33 = void 0;
            if (r5) { block = 5267; continue; }
            r33 = r8.name;
          case 5267:
            r8 = r10[137];
            if (!(r8 === r39)) { block = 5289; continue; }
            r8 = r10[138];
            if (!(r8 === r33)) { block = 5289; continue; }
            r34 = r10[139];
            block = 5355; continue;
          case 5289:
            r8 = r18[18];
            r41 = r8.jsx;
            r8 = r18[15];
            r40 = r8.default;
            r8 = {style: null, numberOfLines: 1, children: null};
            r8.style = r39;
            r8.children = r33;
            r8 = Reflect.apply(r41, r2, [r40, r8]);
            r0 = 137;
            r10[r0] = r39;
            r0 = 138;
            r10[r0] = r33;
            r0 = 139;
            r10[r0] = r8;
            r34 = r8;
          case 5355:
            r33 = r10[140];
            r8 = r15.border;
            if (!(r33 === r8)) { block = 5401; continue; }
            r33 = r10[141];
            r8 = r15.inputBg;
            if (!(r33 === r8)) { block = 5401; continue; }
            r33 = r10[142];
            r8 = r15.text;
            if (!(r33 === r8)) { block = 5401; continue; }
            r41 = r10[143];
            block = 5508; continue;
          case 5401:
            r8 = r18[23];
            r33 = r8.modalInput;
            r8 = [];
            r8[0] = r33;
            r33 = {backgroundColor: null, color: null, borderColor: null};
            r39 = r15.inputBg;
            r33.backgroundColor = r39;
            r39 = r15.text;
            r33.color = r39;
            r39 = r15.border;
            r33.borderColor = r39;
            r8[1] = r33;
            r33 = r15.border;
            r0 = 140;
            r10[r0] = r33;
            r33 = r15.inputBg;
            r0 = 141;
            r10[r0] = r33;
            r33 = r15.text;
            r0 = 142;
            r10[r0] = r33;
            r0 = 143;
            r10[r0] = r8;
            r41 = r8;
          case 5508:
            r8 = r10[144];
            if (!(r8 === r14)) { block = 5522; continue; }
            r40 = r10[145];
            block = 5548; continue;
          case 5522:
            r8 = "devices.remark.placeholder";
            r8 = Reflect.apply(r14, r2, [r8]);
            r0 = 144;
            r10[r0] = r14;
            r0 = 145;
            r10[r0] = r8;
            r40 = r8;
          case 5548:
            r8 = r10[146];
            if (!(r8 === r42)) { block = 5562; continue; }
            r39 = r10[147];
            block = 5584; continue;
          case 5562:
            r8 = make22218(r26);
            r0 = 146;
            r10[r0] = r42;
            r0 = 147;
            r10[r0] = r8;
            r39 = r8;
          case 5584:
            r33 = r10[148];
            r8 = r15.placeholder;
            if (!(r33 === r8)) { block = 5635; continue; }
            r8 = r10[149];
            if (!(r8 === r43)) { block = 5635; continue; }
            r8 = r10[150];
            if (!(r8 === r41)) { block = 5635; continue; }
            r8 = r10[151];
            if (!(r8 === r40)) { block = 5635; continue; }
            r8 = r10[152];
            if (!(r8 === r39)) { block = 5635; continue; }
            r33 = r10[153];
            block = 5748; continue;
          case 5635:
            r8 = r18[18];
            r45 = r8.jsx;
            r8 = r18[5];
            r44 = r8.default;
            r8 = {autoFocus: true, style: null, value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, returnKeyType: "done", onSubmitEditing: null};
            r8.style = r41;
            r8.value = r43;
            r8.onChangeText = r46;
            r8.placeholder = r40;
            r46 = r15.placeholder;
            r8.placeholderTextColor = r46;
            r8.onSubmitEditing = r39;
            r8 = Reflect.apply(r45, r2, [r44, r8]);
            r44 = r15.placeholder;
            r0 = 148;
            r10[r0] = r44;
            r0 = 149;
            r10[r0] = r43;
            r0 = 150;
            r10[r0] = r41;
            r0 = 151;
            r10[r0] = r40;
            r0 = 152;
            r10[r0] = r39;
            r0 = 153;
            r10[r0] = r8;
            r33 = r8;
          case 5748:
            r39 = r10[154];
            r40 = H.globalValue("Symbol");
            r8 = r40.for;
            r8 = Reflect.apply(r8, r40, [r28]);
            if (r39 === r8) { block = 5778; continue; }
            r46 = r10[154];
            block = 5793; continue;
          case 5778:
            r8 = make22219(r26);
            r0 = 154;
            r10[r0] = r8;
            r46 = r8;
          case 5793:
            r39 = r10[155];
            r8 = r15.textSecondary;
            if (!(r39 === r8)) { block = 5812; continue; }
            r41 = r10[156];
            block = 5871; continue;
          case 5812:
            r8 = r18[23];
            r39 = r8.modalButtonText;
            r8 = [];
            r8[0] = r39;
            r39 = {color: null};
            r40 = r15.textSecondary;
            r39.color = r40;
            r8[1] = r39;
            r39 = r15.textSecondary;
            r0 = 155;
            r10[r0] = r39;
            r0 = 156;
            r10[r0] = r8;
            r41 = r8;
          case 5871:
            r8 = r10[157];
            if (!(r8 === r14)) { block = 5885; continue; }
            r40 = r10[158];
            block = 5911; continue;
          case 5885:
            r8 = "common.cancel";
            r8 = Reflect.apply(r14, r2, [r8]);
            r0 = 157;
            r10[r0] = r14;
            r0 = 158;
            r10[r0] = r8;
            r40 = r8;
          case 5911:
            r8 = r10[159];
            if (!(r8 === r41)) { block = 5933; continue; }
            r8 = r10[160];
            if (!(r8 === r40)) { block = 5933; continue; }
            r39 = r10[161];
            block = 6044; continue;
          case 5933:
            r45 = r18[18];
            r44 = r45.jsx;
            r43 = r9.TouchableOpacity;
            r8 = {style: null, onPress: null, children: null};
            r47 = r18[23];
            r47 = r47.modalButton;
            r8.style = r47;
            r8.onPress = r46;
            r47 = r45.jsx;
            r45 = r18[15];
            r46 = r45.default;
            r45 = {style: null, children: null};
            r45.style = r41;
            r45.children = r40;
            r45 = Reflect.apply(r47, r2, [r46, r45]);
            r8.children = r45;
            r8 = Reflect.apply(r44, r2, [r43, r8]);
            r0 = 159;
            r10[r0] = r41;
            r0 = 160;
            r10[r0] = r40;
            r0 = 161;
            r10[r0] = r8;
            r39 = r8;
          case 6044:
            r40 = r10[162];
            r8 = r15.primary;
            if (!(r40 === r8)) { block = 6063; continue; }
            r41 = r10[163];
            block = 6122; continue;
          case 6063:
            r8 = r18[23];
            r40 = r8.modalButton;
            r8 = [];
            r8[0] = r40;
            r40 = {backgroundColor: null};
            r43 = r15.primary;
            r40.backgroundColor = r43;
            r8[1] = r40;
            r40 = r15.primary;
            r0 = 162;
            r10[r0] = r40;
            r0 = 163;
            r10[r0] = r8;
            r41 = r8;
          case 6122:
            r8 = r10[164];
            if (!(r8 === r42)) { block = 6136; continue; }
            r40 = r10[165];
            block = 6158; continue;
          case 6136:
            r8 = make22220(r26);
            r0 = 164;
            r10[r0] = r42;
            r0 = 165;
            r10[r0] = r8;
            r40 = r8;
          case 6158:
            r42 = r10[166];
            r8 = r15.white;
            if (!(r42 === r8)) { block = 6178; continue; }
            r42 = r10[167];
            block = 6239; continue;
          case 6178:
            r8 = r18[23];
            r43 = r8.modalButtonText;
            r8 = [];
            r8[0] = r43;
            r43 = {color: null};
            r44 = r15.white;
            r43.color = r44;
            r8[1] = r43;
            r15 = r15.white;
            r0 = 166;
            r10[r0] = r15;
            r0 = 167;
            r10[r0] = r8;
            r42 = r8;
          case 6239:
            r8 = r10[168];
            if (!(r8 === r14)) { block = 6253; continue; }
            r15 = r10[169];
            block = 6279; continue;
          case 6253:
            r8 = "common.save";
            r8 = Reflect.apply(r14, r2, [r8]);
            r0 = 168;
            r10[r0] = r14;
            r0 = 169;
            r10[r0] = r8;
            r15 = r8;
          case 6279:
            r8 = r10[170];
            if (!(r8 === r42)) { block = 6301; continue; }
            r8 = r10[171];
            if (!(r8 === r15)) { block = 6301; continue; }
            r14 = r10[172];
            block = 6363; continue;
          case 6301:
            r8 = r18[18];
            r44 = r8.jsx;
            r8 = r18[15];
            r43 = r8.default;
            r8 = {style: null, children: null};
            r8.style = r42;
            r8.children = r15;
            r8 = Reflect.apply(r44, r2, [r43, r8]);
            r0 = 170;
            r10[r0] = r42;
            r0 = 171;
            r10[r0] = r15;
            r0 = 172;
            r10[r0] = r8;
            r14 = r8;
          case 6363:
            r8 = r10[173];
            if (!(r8 === r41)) { block = 6393; continue; }
            r8 = r10[174];
            if (!(r8 === r40)) { block = 6393; continue; }
            r8 = r10[175];
            if (!(r8 === r14)) { block = 6393; continue; }
            r15 = r10[176];
            block = 6467; continue;
          case 6393:
            r8 = r18[18];
            r43 = r8.jsx;
            r42 = r9.TouchableOpacity;
            r8 = {style: null, onPress: null, children: null};
            r8.style = r41;
            r8.onPress = r40;
            r8.children = r14;
            r8 = Reflect.apply(r43, r2, [r42, r8]);
            r0 = 173;
            r10[r0] = r41;
            r0 = 174;
            r10[r0] = r40;
            r0 = 175;
            r10[r0] = r14;
            r0 = 176;
            r10[r0] = r8;
            r15 = r8;
          case 6467:
            r8 = r10[177];
            if (!(r8 === r39)) { block = 6489; continue; }
            r8 = r10[178];
            if (!(r8 === r15)) { block = 6489; continue; }
            r14 = r10[179];
            block = 6569; continue;
          case 6489:
            r8 = r18[18];
            r41 = r8.jsxs;
            r40 = r9.View;
            r8 = {style: null, children: null};
            r42 = r18[23];
            r42 = r42.modalActions;
            r8.style = r42;
            r42 = [];
            r42[0] = r39;
            r42[1] = r15;
            r8.children = r42;
            r8 = Reflect.apply(r41, r2, [r40, r8]);
            r0 = 177;
            r10[r0] = r39;
            r0 = 178;
            r10[r0] = r15;
            r0 = 179;
            r10[r0] = r8;
            r14 = r8;
          case 6569:
            r8 = r10[180];
            if (!(r8 === r37)) { block = 6618; continue; }
            r8 = r10[181];
            if (!(r8 === r36)) { block = 6618; continue; }
            r8 = r10[182];
            if (!(r8 === r34)) { block = 6618; continue; }
            r8 = r10[183];
            if (!(r8 === r33)) { block = 6618; continue; }
            r8 = r10[184];
            if (!(r8 === r14)) { block = 6618; continue; }
            r15 = r10[185];
            block = 6757; continue;
          case 6618:
            r41 = r18[18];
            r40 = r41.jsx;
            r39 = r9.View;
            r8 = {style: null, children: null};
            r42 = r18[23];
            r42 = r42.modalBackdrop;
            r8.style = r42;
            r43 = r41.jsxs;
            r42 = r9.View;
            r41 = {style: null, children: null};
            r41.style = r37;
            r44 = [];
            r44[0] = r36;
            r44[1] = r34;
            r44[2] = r33;
            r44[3] = r14;
            r41.children = r44;
            r41 = Reflect.apply(r43, r2, [r42, r41]);
            r8.children = r41;
            r8 = Reflect.apply(r40, r2, [r39, r8]);
            r0 = 180;
            r10[r0] = r37;
            r0 = 181;
            r10[r0] = r36;
            r0 = 182;
            r10[r0] = r34;
            r0 = 183;
            r10[r0] = r33;
            r0 = 184;
            r10[r0] = r14;
            r0 = 185;
            r10[r0] = r8;
            r15 = r8;
          case 6757:
            r4 = !r4;
            r8 = r10[186];
            if (!(r8 === r4)) { block = 6782; continue; }
            r8 = r10[187];
            if (!(r8 === r15)) { block = 6782; continue; }
            r14 = r10[188];
            block = 6849; continue;
          case 6782:
            r8 = r18[18];
            r34 = r8.jsx;
            r33 = r9.Modal;
            r8 = {visible: null, transparent: true, animationType: "fade", onRequestClose: null, children: null};
            r8.visible = r4;
            r8.onRequestClose = r35;
            r8.children = r15;
            r8 = Reflect.apply(r34, r2, [r33, r8]);
            r0 = 186;
            r10[r0] = r4;
            r0 = 187;
            r10[r0] = r15;
            r0 = 188;
            r10[r0] = r8;
            r14 = r8;
          case 6849:
            r8 = r10[189];
            if (!(r8 === r31)) { block = 6898; continue; }
            r8 = r10[190];
            if (!(r8 === r30)) { block = 6898; continue; }
            r8 = r10[191];
            if (!(r8 === r29)) { block = 6898; continue; }
            r8 = r10[192];
            if (!(r8 === r27)) { block = 6898; continue; }
            r8 = r10[193];
            if (!(r8 === r14)) { block = 6898; continue; }
            r15 = r10[194];
            block = 7053; continue;
          case 6898:
            r35 = r18[18];
            r34 = r35.jsx;
            r33 = r9.KeyboardAvoidingView;
            r8 = {style: null, behavior: "height", children: null};
            r36 = r18[23];
            r36 = r36.flex;
            r8.style = r36;
            r37 = r35.jsxs;
            r35 = r18[11];
            r36 = r35.default;
            r35 = {title: null, onBack: null, actions: null, children: null};
            r35.title = r30;
            r35.onBack = r31;
            r35.actions = r38;
            r38 = [];
            r38[0] = r29;
            r38[1] = r27;
            r38[2] = r14;
            r35.children = r38;
            r35 = Reflect.apply(r37, r2, [r36, r35]);
            r8.children = r35;
            r8 = Reflect.apply(r34, r2, [r33, r8]);
            r0 = 189;
            r10[r0] = r31;
            r0 = 190;
            r10[r0] = r30;
            r0 = 191;
            r10[r0] = r29;
            r0 = 192;
            r10[r0] = r27;
            r0 = 193;
            r10[r0] = r14;
            r0 = 194;
            r10[r0] = r8;
            r15 = r8;
          case 7053:
            r14 = r10[195];
            r27 = H.globalValue("Symbol");
            r8 = r27.for;
            r8 = Reflect.apply(r8, r27, [r28]);
            if (r14 === r8) { block = 7083; continue; }
            r30 = r10[195];
            block = 7098; continue;
          case 7083:
            r8 = make22221(r26);
            r0 = 195;
            r10[r0] = r8;
            r30 = r8;
          case 7098:
            r8 = r10[196];
            if (!(r8 === r12)) { block = 7112; continue; }
            r14 = r10[197];
            block = 7167; continue;
          case 7112:
            r8 = r18[18];
            r29 = r8.jsx;
            r8 = r18[16];
            r27 = r8.default;
            r8 = {visible: null, onClose: null};
            r8.visible = r12;
            r8.onClose = r30;
            r8 = Reflect.apply(r29, r2, [r27, r8]);
            r0 = 196;
            r10[r0] = r12;
            r0 = 197;
            r10[r0] = r8;
            r14 = r8;
          case 7167:
            r12 = r10[198];
            r27 = H.globalValue("Symbol");
            r8 = r27.for;
            r8 = Reflect.apply(r8, r27, [r28]);
            if (r12 === r8) { block = 7197; continue; }
            r29 = r10[198];
            block = 7212; continue;
          case 7197:
            r8 = make22222(r26);
            r0 = 198;
            r10[r0] = r8;
            r29 = r8;
          case 7212:
            r8 = r10[199];
            if (!(r8 === r13)) { block = 7226; continue; }
            r12 = r10[200];
            block = 7274; continue;
          case 7226:
            r8 = H.scope(r26);
            r28 = r32.default;
            r27 = make31577(r8);
            r27 = Reflect.apply(r28, r2, [r27]);
            r8[0] = r27;
            r8 = make31578(r8);
            r0 = 199;
            r10[r0] = r13;
            r0 = 200;
            r10[r0] = r8;
            r12 = r8;
          case 7274:
            r8 = r10[201];
            if (!(r8 === r25)) { block = 7296; continue; }
            r8 = r10[202];
            if (!(r8 === r12)) { block = 7296; continue; }
            r13 = r10[203];
            block = 7366; continue;
          case 7296:
            r8 = r18[18];
            r28 = r8.jsx;
            r8 = r18[17];
            r27 = r8.default;
            r8 = {visible: null, onDismiss: null, onPaired: null};
            r8.visible = r25;
            r8.onDismiss = r29;
            r8.onPaired = r12;
            r8 = Reflect.apply(r28, r2, [r27, r8]);
            r0 = 201;
            r10[r0] = r25;
            r0 = 202;
            r10[r0] = r12;
            r0 = 203;
            r10[r0] = r8;
            r13 = r8;
          case 7366:
            r8 = r10[204];
            if (!(r8 === r23)) { block = 7399; continue; }
            r8 = r10[205];
            if (!(r8 === r20)) { block = 7399; continue; }
            r8 = r10[206];
            if (!(r8 === r11)) { block = 7399; continue; }
            r12 = r10[207];
            block = 7580; continue;
          case 7399:
            r8 = null;
            if (!r20) { block = 7549; continue; }
            r8 = null;
            if (!r23) { block = 7549; continue; }
            r29 = r18[18];
            r28 = r29.jsx;
            r25 = r21[36];
            r25 = Reflect.apply(r22, r2, [r25]);
            r27 = r25.PageSlideLayer;
            r25 = {onBack: null, children: null};
            r30 = make22223(r26);
            r25.onBack = r30;
            r31 = r29.jsx;
            r29 = r18[12];
            r30 = r29.default;
            r29 = {api: null, onBack: null, onChange: null};
            r29.api = r23;
            r33 = make22224(r26);
            r29.onBack = r33;
            r33 = r32.default;
            r32 = make22225(r26);
            r32 = Reflect.apply(r33, r2, [r32]);
            r29.onChange = r32;
            r29 = Reflect.apply(r31, r2, [r30, r29]);
            r25.children = r29;
            r24 = H.globalValue("HermesInternal");
            r29 = r24.concat;
            r24 = "network-";
            r24 = Reflect.apply(r29, r24, [r20]);
            r8 = Reflect.apply(r28, r2, [r27, r25, r24]);
          case 7549:
            r0 = 204;
            r10[r0] = r23;
            r0 = 205;
            r10[r0] = r20;
            r0 = 206;
            r10[r0] = r11;
            r0 = 207;
            r10[r0] = r8;
            r12 = r8;
          case 7580:
            r8 = r10[208];
            if (!(r8 === r19)) { block = 7613; continue; }
            r8 = r10[209];
            if (!(r8 === r17)) { block = 7613; continue; }
            r8 = r10[210];
            if (!(r8 === r16)) { block = 7613; continue; }
            r11 = r10[211];
            block = 7759; continue;
          case 7613:
            r8 = null;
            if (!r16) { block = 7728; continue; }
            r20 = r18[18];
            r23 = r20.jsx;
            r21 = r21[36];
            r21 = Reflect.apply(r22, r2, [r21]);
            r22 = r21.PageSlideLayer;
            r21 = {onBack: null, children: null};
            r24 = make22226(r26);
            r21.onBack = r24;
            r25 = r20.jsx;
            r20 = r18[13];
            r24 = r20.default;
            r20 = {devices: null, onBack: null};
            r28 = r19.map;
            r27 = make22227(r26);
            r27 = Reflect.apply(r28, r19, [r27]);
            r20.devices = r27;
            r26 = make22228(r26);
            r20.onBack = r26;
            r20 = Reflect.apply(r25, r2, [r24, r20]);
            r21.children = r20;
            r20 = "network-setup";
            r8 = Reflect.apply(r23, r2, [r22, r21, r20]);
          case 7728:
            r0 = 208;
            r10[r0] = r19;
            r0 = 209;
            r10[r0] = r17;
            r0 = 210;
            r10[r0] = r16;
            r0 = 211;
            r10[r0] = r8;
            r11 = r8;
          case 7759:
            r8 = r10[212];
            if (!(r8 === r15)) { block = 7805; continue; }
            r8 = r10[213];
            if (!(r8 === r14)) { block = 7805; continue; }
            r8 = r10[214];
            if (!(r8 === r13)) { block = 7805; continue; }
            r8 = r10[215];
            if (!(r8 === r12)) { block = 7805; continue; }
            r8 = r10[216];
            if (!(r8 === r11)) { block = 7805; continue; }
            r8 = r10[217];
            block = 7917; continue;
          case 7805:
            r16 = r18[18];
            r17 = r16.jsxs;
            r16 = r9.View;
            r9 = {style: null, children: null};
            r18 = r18[23];
            r18 = r18.flex;
            r9.style = r18;
            r18 = [];
            r18[0] = r15;
            r18[1] = r14;
            r18[2] = r13;
            r18[3] = r12;
            r18[4] = r11;
            r9.children = r18;
            r9 = Reflect.apply(r17, r2, [r16, r9]);
            r0 = 212;
            r10[r0] = r15;
            r0 = 213;
            r10[r0] = r14;
            r0 = 214;
            r10[r0] = r13;
            r0 = 215;
            r10[r0] = r12;
            r0 = 216;
            r10[r0] = r11;
            r0 = 217;
            r10[r0] = r9;
            r8 = r9;
          case 7917:
            return r8;
        }
      }
    }, env);
  }

  // F9810 · _temp2
  function make9810(env) {
    return H.capture(function _temp2(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.deviceId;
      r0 = [];
      r0[0] = r2;
      r1 = r1.remark;
      if (!(r1)) {
        r1 = "";
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F9811 · _temp
  function make9811(env) {
    return H.capture(function _temp(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.deviceId;
      r0 = [];
      r0[0] = r2;
      r1 = r1.remark;
      if (!(r1)) {
        r1 = "";
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F9812 · deviceRowKey
  function make9812(env) {
    return H.capture(function deviceRowKey(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F22197 · t3
  function make22197(env) {
    return H.capture(function t3(arg1) {
      const value = env[14];
      return value(arg1);
    }, env);
  }

  // F22198 · t5
  function make22198(env) {
    return H.capture(function t5(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[16];
      const value2 = make31562(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F22199 · t7
  function make22199(env) {
    return H.capture(function t7(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r2 = H.scope(env);
      r4 = arg1;
      r2[0] = r4;
      r1 = r3[20];
      r0 = void 0;
      if (!(r1)) {
        r3 = r3[19];
        r2 = make31563(r2);
        r2 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F22200 · t8
  function make22200(env) {
    return H.capture(function t8() {
      const global_Object = H.globalValue("Object");
      const get_fromEntries = global_Object.fromEntries;
      const value = env[7];
      const get_map = value.map;
      const get_p = env.p;
      const value2 = get_p[22];
      const value3 = Reflect.apply(get_map, value, [value2]);
      return Reflect.apply(get_fromEntries, global_Object, [value3]);
    }, env);
  }

  // F22201 · t9
  function make22201(env) {
    return H.capture(function t9() {
      const value = env[23];
      const global_Object = H.globalValue("Object");
      const get_fromEntries = global_Object.fromEntries;
      const value2 = env[7];
      const get_map = value2.map;
      const get_p = env.p;
      const value3 = get_p[21];
      const value4 = Reflect.apply(get_map, value2, [value3]);
      const value5 = Reflect.apply(get_fromEntries, global_Object, [value4]);
      value(value5);
      return void 0;
    }, env);
  }

  // F22202 · confirmDelete
  function make22202(env) {
    return H.capture(function confirmDelete(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r2 = env;
      r2 = r2[2];
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r1[1] = r2;
      r2 = env.p;
      r2 = r2[2];
      r2 = r2.default;
      r0 = void 0;
      r1 = make31564(r1);
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F22203 · openRemarkEditor
  function make22203(env) {
    return H.capture(function openRemarkEditor(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = env;
      r1 = arg1;
      r2 = r3[28];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r1]);
      r2 = r3[30];
      r3 = r3[22];
      r1 = r1.deviceId;
      r1 = r3[r1];
      if (!(r1)) {
        r1 = "";
      }
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F22204 · renderDeviceRow
  function make22204(env) {
    return H.capture(function renderDeviceRow(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50;
      r26 = env;
      r27 = H.scope(env);
      r24 = arg1;
      r27[0] = r24;
      r6 = r24.enabled;
      r4 = globalThis;
      r5 = H.globalValue("Boolean");
      r9 = r26[6];
      r1 = null;
      r2 = r9 == r1;
      r0 = void 0;
      r4 = void 0;
      if (!(r2)) {
        r8 = r9.has;
        r7 = r24.deviceId;
        r4 = Reflect.apply(r8, r9, [r7]);
      }
      r2 = false;
      r3 = r6 !== r2;
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r24.credentialRevokedAt;
      if (!(r5)) {
        r34 = "";
        if (!(r3)) {
          r6 = r26[9];
          r5 = "devices.state.disabled";
          r34 = Reflect.apply(r6, r0, [r5]);
        }
      } else {
        r6 = r24.credentialRevokedReason;
        r5 = "expired";
        if (!(r6 === r5)) {
          r6 = r24.credentialRevokedReason;
          r5 = "unpaired";
          if (!(r6 === r5)) {
            r6 = r26[9];
            r5 = "devices.paired.revoked";
            r5 = Reflect.apply(r6, r0, [r5]);
          } else {
            r7 = r26[9];
            r6 = "devices.paired.unpaired";
            r5 = Reflect.apply(r7, r0, [r6]);
          }
        } else {
          r7 = r26[9];
          r6 = "devices.paired.revokedExpired";
          r5 = Reflect.apply(r7, r0, [r6]);
        }
        r34 = r5;
      }
      r5 = r24.credentialRevokedAt;
      r6 = r26[8];
      if (!(r5)) {
        if (!(r3)) {
          r37 = r6.textMuted;
          r25 = r6;
        } else {
          r37 = r6.textSecondary;
          r25 = r6;
        }
      } else {
        r37 = r6.error;
        r25 = r6;
      }
      r12 = null;
      if (r4) {
        r15 = env.p;
        r4 = r15[18];
        r7 = r4.jsx;
        r4 = r15[4];
        r6 = r4.View;
        r4 = r15[23];
        r5 = r4.deviceActions;
        r4 = [];
        r4[0] = r5;
        r11 = r26[20];
        r8 = r11;
        if (r11) {
          r5 = r15[23];
          r8 = r5.fullWidthActions;
        }
        r5 = {style: null, children: null};
        r4[1] = r8;
        r5.style = r4;
        r4 = r15[18];
        r9 = r4.jsxs;
        r4 = r15[4];
        r8 = r4.TouchableOpacity;
        r4 = r15[23];
        r4 = r4.actionButton;
        r10 = [];
        r10[0] = r4;
        if (r11) {
          r4 = r15[23];
          r11 = r4.fullWidthActionButton;
        }
        r4 = {style: null, onLayout: null, onPress: null, hitSlop: 6, accessibilityRole: "button", accessibilityLabel: null, children: null};
        r10[1] = r11;
        r4.style = r10;
        r10 = make31569(r26);
        r4.onLayout = r10;
        r10 = make31570(r27);
        r4.onPress = r10;
        r16 = r26[9];
        r11 = {name: null};
        r10 = r24.name;
        r11.name = r10;
        r10 = "devices.action.a11yNetwork";
        r10 = Reflect.apply(r16, r0, [r10, r11]);
        r4.accessibilityLabel = r10;
        r10 = r15[18];
        r13 = r10.jsx;
        r10 = r15[14];
        r11 = r10.default;
        r10 = {size: 14, color: null};
        r14 = r25.primary;
        r10.color = r14;
        r11 = Reflect.apply(r13, r0, [r11, r10]);
        r10 = [];
        r10[0] = r11;
        r11 = r15[18];
        r14 = r11.jsx;
        r11 = r15[15];
        r13 = r11.default;
        r11 = {style: null, numberOfLines: 1, adjustsFontSizeToFit: true, minimumFontScale: 0.85, children: null};
        r15 = r15[23];
        r17 = r15.actionButtonText;
        r15 = [];
        r15[0] = r17;
        r17 = {color: null};
        r18 = r25.primary;
        r17.color = r18;
        r15[1] = r17;
        r11.style = r15;
        r15 = "devices.action.network";
        r15 = Reflect.apply(r16, r0, [r15]);
        r11.children = r15;
        r11 = Reflect.apply(r14, r0, [r13, r11]);
        r10[1] = r11;
        r4.children = r10;
        r4 = Reflect.apply(r9, r0, [r8, r4]);
        r5.children = r4;
        r4 = r26[17];
        r12 = Reflect.apply(r7, r0, [r6, r5, r4]);
      }
      r13 = env.p;
      r4 = r13[18];
      r6 = r4.jsxs;
      r4 = r13[4];
      r5 = r4.View;
      r4 = {style: null, children: null};
      r7 = r13[23];
      r8 = r7.deviceRow;
      r7 = [];
      r7[0] = r8;
      r8 = {backgroundColor: null, borderColor: null};
      r9 = r25.cardBg;
      r8.backgroundColor = r9;
      r9 = r25.border;
      r8.borderColor = r9;
      r7[1] = r8;
      r4.style = r7;
      r7 = r26[15];
      r8 = null;
      if (r7) {
        r11 = arg2;
        r16 = arg3;
        r7 = r13[18];
        r10 = r7.jsx;
        r9 = r13[0];
        r7 = r13[1];
        r7 = r7[30];
        r7 = Reflect.apply(r9, r0, [r7]);
        r9 = r7.GestureDetector;
        r7 = {gesture: null, children: null};
        r7.gesture = r11;
        r11 = r13[18];
        r15 = r11.jsxs;
        r11 = r13[4];
        r14 = r11.View;
        r11 = {style: null, onLayout: null, accessible: true, accessibilityRole: "button", accessibilityLabel: null, children: null};
        r17 = r13[23];
        r17 = r17.dragHandle;
        r11.style = r17;
        r11.onLayout = r16;
        r18 = r26[9];
        r17 = {name: null};
        r16 = r24.name;
        r17.name = r16;
        r16 = "devices.action.a11yReorder";
        r16 = Reflect.apply(r18, r0, [r16, r17]);
        r11.accessibilityLabel = r16;
        r16 = r13[18];
        r18 = r16.jsx;
        r16 = r13[4];
        r17 = r16.View;
        r16 = {style: null};
        r19 = r13[23];
        r20 = r19.dragDot;
        r19 = [];
        r19[0] = r20;
        r20 = {backgroundColor: null};
        r21 = r25.textMuted;
        r20.backgroundColor = r21;
        r19[1] = r20;
        r16.style = r19;
        r17 = Reflect.apply(r18, r0, [r17, r16]);
        r16 = [];
        r16[0] = r17;
        r17 = r13[18];
        r19 = r17.jsx;
        r17 = r13[4];
        r18 = r17.View;
        r17 = {style: null};
        r20 = r13[23];
        r21 = r20.dragDot;
        r20 = [];
        r20[0] = r21;
        r21 = {backgroundColor: null};
        r22 = r25.textMuted;
        r21.backgroundColor = r22;
        r20[1] = r21;
        r17.style = r20;
        r17 = Reflect.apply(r19, r0, [r18, r17]);
        r16[1] = r17;
        r17 = r13[18];
        r19 = r17.jsx;
        r17 = r13[4];
        r18 = r17.View;
        r17 = {style: null};
        r20 = r13[23];
        r21 = r20.dragDot;
        r20 = [];
        r20[0] = r21;
        r21 = {backgroundColor: null};
        r22 = r25.textMuted;
        r21.backgroundColor = r22;
        r20[1] = r21;
        r17.style = r20;
        r17 = Reflect.apply(r19, r0, [r18, r17]);
        r16[2] = r17;
        r11.children = r16;
        r11 = Reflect.apply(r15, r0, [r14, r11]);
        r7.children = r11;
        r8 = Reflect.apply(r10, r0, [r9, r7]);
      }
      r7 = [];
      r7[0] = r8;
      r8 = r13[18];
      r10 = r8.jsxs;
      r8 = r13[4];
      r9 = r8.View;
      r8 = {style: null, children: null};
      r11 = r13[23];
      r11 = r11.deviceBody;
      r8.style = r11;
      r11 = r13[18];
      r15 = r11.jsx;
      r11 = r13[4];
      r14 = r11.View;
      r11 = {style: null, children: null};
      r16 = r13[23];
      r17 = r16.platformIcon;
      r16 = [];
      r16[0] = r17;
      r17 = {backgroundColor: null};
      r18 = r25.surface;
      r17.backgroundColor = r18;
      r16[1] = r17;
      r11.style = r16;
      r16 = r13[18];
      r18 = r16.jsx;
      r23 = r13[0];
      r22 = r13[1];
      r16 = r22[31];
      r16 = Reflect.apply(r23, r0, [r16]);
      r17 = r16.DevicePlatformIcon;
      r16 = {kind: null, size: 20, color: null};
      r19 = r22[32];
      r19 = Reflect.apply(r23, r0, [r19]);
      r20 = r19.deviceIconKind;
      r19 = r24.hostPlatform;
      r19 = Reflect.apply(r20, r0, [r19]);
      r16.kind = r19;
      r19 = r25.textSecondary;
      r16.color = r19;
      r16 = Reflect.apply(r18, r0, [r17, r16]);
      r11.children = r16;
      r14 = Reflect.apply(r15, r0, [r14, r11]);
      r11 = [];
      r11[0] = r14;
      r14 = r13[18];
      r16 = r14.jsxs;
      r14 = r13[4];
      r15 = r14.View;
      r14 = {style: null, onLayout: null, children: null};
      r17 = r13[23];
      r17 = r17.deviceMain;
      r14.style = r17;
      r17 = make31571(r26);
      r14.onLayout = r17;
      r17 = r13[18];
      r19 = r17.jsx;
      r17 = r13[4];
      r18 = r17.View;
      r17 = {style: null, children: null};
      r20 = r13[23];
      r20 = r20.deviceTopLine;
      r17.style = r20;
      r20 = r13[18];
      r28 = r20.jsxs;
      r20 = r13[4];
      r21 = r20.View;
      r20 = {style: null, children: null};
      r29 = r13[23];
      r29 = r29.nameLine;
      r20.style = r29;
      r29 = r13[18];
      r31 = r29.jsx;
      r29 = r13[15];
      r30 = r29.default;
      r29 = {style: null, numberOfLines: 1, children: null};
      r32 = r13[23];
      r33 = r32.deviceName;
      r32 = [];
      r32[0] = r33;
      r33 = {color: null};
      r35 = r25.text;
      r33.color = r35;
      r32[1] = r33;
      r29.style = r32;
      r33 = r26[22];
      r32 = r24.deviceId;
      r32 = r33[r32];
      if (!(r32)) {
        r32 = r24.name;
      }
      r29.children = r32;
      r30 = Reflect.apply(r31, r0, [r30, r29]);
      r29 = [];
      r29[0] = r30;
      r31 = r26[1];
      r30 = null;
      if (r31) {
        r31 = r13[18];
        r33 = r31.jsx;
        r31 = r13[4];
        r32 = r31.TouchableOpacity;
        r31 = {style: null, onPress: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, children: null};
        r35 = r13[23];
        r35 = r35.remarkButton;
        r31.style = r35;
        r35 = make31572(r27);
        r31.onPress = r35;
        r38 = r26[9];
        r36 = {name: null};
        r35 = r24.name;
        r36.name = r35;
        r35 = "devices.action.a11yRemark";
        r35 = Reflect.apply(r38, r0, [r35, r36]);
        r31.accessibilityLabel = r35;
        r35 = r13[18];
        r38 = r35.jsx;
        r35 = r22[33];
        r35 = Reflect.apply(r23, r0, [r35]);
        r36 = r35.IconEditOutline16;
        r35 = {size: 15, color: null};
        r39 = r25.textSecondary;
        r35.color = r39;
        r35 = Reflect.apply(r38, r0, [r36, r35]);
        r31.children = r35;
        r30 = Reflect.apply(r33, r0, [r32, r31]);
      }
      r29[1] = r30;
      r20.children = r29;
      r20 = Reflect.apply(r28, r0, [r21, r20]);
      r17.children = r20;
      r18 = Reflect.apply(r19, r0, [r18, r17]);
      r17 = [];
      r17[0] = r18;
      r18 = r13[18];
      r20 = r18.jsxs;
      r18 = r13[4];
      r19 = r18.View;
      r18 = {style: null, children: null};
      r21 = r13[23];
      r21 = r21.deviceStatusLine;
      r18.style = r21;
      r28 = null;
      if (r34) {
        r21 = r13[18];
        r30 = r21.jsx;
        r21 = r13[4];
        r29 = r21.View;
        r21 = {style: null, children: null};
        r31 = r13[23];
        r31 = r31.stateLine;
        r21.style = r31;
        r31 = r13[18];
        r33 = r31.jsx;
        r31 = r13[15];
        r32 = r31.default;
        r31 = {style: null, numberOfLines: 1, children: null};
        r35 = r13[23];
        r36 = r35.deviceState;
        r35 = [];
        r35[0] = r36;
        r36 = {color: null};
        r36.color = r37;
        r35[1] = r36;
        r31.style = r35;
        r31.children = r34;
        r31 = Reflect.apply(r33, r0, [r32, r31]);
        r21.children = r31;
        r28 = Reflect.apply(r30, r0, [r29, r21]);
      }
      r21 = [];
      r21[0] = r28;
      r2 = r26[20];
      r28 = null;
      if (!(r2)) {
        r28 = r12;
      }
      r21[1] = r28;
      r18.children = r21;
      r18 = Reflect.apply(r20, r0, [r19, r18]);
      r17[1] = r18;
      r14.children = r17;
      r14 = Reflect.apply(r16, r0, [r15, r14]);
      r11[1] = r14;
      r14 = r13[18];
      r16 = r14.jsxs;
      r14 = r13[4];
      r15 = r14.View;
      r14 = {style: null, children: null};
      r17 = r13[23];
      r17 = r17.rightControls;
      r14.style = r17;
      r17 = r26[3];
      r18 = null;
      if (r17) {
        r17 = r13[18];
        r20 = r17.jsx;
        r19 = r13[20];
        r17 = {enabled: null, label: null, onCommit: null, onError: null};
        r17.enabled = r3;
        r21 = make31573(r27);
        r17.label = r21;
        r21 = make31574(r27);
        r17.onCommit = r21;
        r21 = make31575(r26);
        r17.onError = r21;
        r18 = Reflect.apply(r20, r0, [r19, r17]);
      }
      r17 = [];
      r17[0] = r18;
      r19 = r26[2];
      r18 = null;
      if (r19) {
        r19 = r13[18];
        r21 = r19.jsx;
        r19 = r13[4];
        r20 = r19.TouchableOpacity;
        r19 = {style: null, onPress: null, hitSlop: 4, accessibilityRole: "button", accessibilityLabel: null, children: null};
        r28 = r13[23];
        r28 = r28.deleteButton;
        r19.style = r28;
        r27 = make31576(r27);
        r19.onPress = r27;
        r27 = r26[9];
        r26 = {name: null};
        r24 = r24.name;
        r26.name = r24;
        r24 = "devices.action.a11yDelete";
        r24 = Reflect.apply(r27, r0, [r24, r26]);
        r19.accessibilityLabel = r24;
        r24 = r13[18];
        r24 = r24.jsx;
        r22 = r22[33];
        r22 = Reflect.apply(r23, r0, [r22]);
        r23 = r22.IconTrashOutline16;
        r22 = {size: 16, color: null};
        r25 = r25.error;
        r22.color = r25;
        r22 = Reflect.apply(r24, r0, [r23, r22]);
        r19.children = r22;
        r18 = Reflect.apply(r21, r0, [r20, r19]);
      }
      r17[1] = r18;
      r14.children = r17;
      r14 = Reflect.apply(r16, r0, [r15, r14]);
      r11[2] = r14;
      r8.children = r11;
      r8 = Reflect.apply(r10, r0, [r9, r8]);
      r7[1] = r8;
      r8 = null;
      if (r2) {
        r8 = null;
        if (r12) {
          r9 = r13[18];
          r11 = r9.jsx;
          r9 = r13[4];
          r10 = r9.View;
          r9 = {style: null, children: null};
          r13 = r13[23];
          r13 = r13.deviceActionsFullRow;
          r9.style = r13;
          r9.children = r12;
          r8 = Reflect.apply(r11, r0, [r10, r9]);
        }
      }
      r7[2] = r8;
      r4.children = r7;
      r4 = Reflect.apply(r6, r0, [r5, r4]);
      return r4;
    }, env);
  }

  // F22205 · startPairing
  function make22205(env) {
    return H.capture(function startPairing(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[35];
      r2 = r1.current;
      r0 = null;
      if (!(r2 == r0)) {
        r4 = arg1;
        r1 = "pickAlbum";
        r3 = "scan";
        if (!(!(r4 === r3))) {
          r1 = r3;
        }
        r1 = r2[r1];
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22206 · onScan
  function make22206(env) {
    return H.capture(function onScan() {
      const value = env[37];
      return value("scan");
    }, env);
  }

  // F22207 · onPickAlbum
  function make22207(env) {
    return H.capture(function onPickAlbum() {
      const value = env[37];
      return value("album");
    }, env);
  }

  // F22208 · t27
  function make22208(env) {
    return H.capture(function t27(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg2;
      r5 = r2.ordered;
      r2 = r2.anchorIndex;
      r3 = env;
      r4 = r3[4];
      r0 = null;
      if (!(r4 == r0)) {
        r3 = arg1;
        r3 = r3.deviceId;
        r5 = r5[r2];
        r1 = r5 == r0;
        r0 = void 0;
        r2 = void 0;
        if (!(r1)) {
          r2 = r5.deviceId;
        }
        r2 = Reflect.apply(r4, r0, [r3, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22209 · t30
  function make22209(env) {
    return H.capture(function t30() {
      const value = env[12];
      return value(true);
    }, env);
  }

  // F22210 · t31
  function make22210(env) {
    return H.capture(function t31() {
      const value = env[13];
      return value(true);
    }, env);
  }

  // F22211 · t33
  function make22211(env) {
    return H.capture(function t33() {
      const value = env[36];
      return value(null);
    }, env);
  }

  // F22212 · t34
  function make22212(env) {
    return H.capture(function t34() {
      const value = env[36];
      const value2 = {message: "", branch: "lan"};
      return value(value2);
    }, env);
  }

  // F22213 · t35
  function make22213(env) {
    return H.capture(function t35(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg3;
      r3 = env;
      r4 = r3[36];
      r3 = {message: null, branch: null, scene: null, credentialStuck: null};
      r5 = arg1;
      r3.message = r5;
      r5 = arg2;
      r3.branch = r5;
      r0 = null;
      r2 = r6 == r0;
      r1 = void 0;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6.scene;
      }
      r3.scene = r5;
      r0 = r6 == r0;
      r5 = void 0;
      if (!(r0)) {
        r5 = r6.credentialStuck;
      }
      r3.credentialStuck = r5;
      r3 = Reflect.apply(r4, r1, [r3]);
      return r3;
    }, env);
  }

  // F22214 · t43
  function make22214(env) {
    return H.capture(function t43() {
      const value = env[36];
      return value(null);
    }, env);
  }

  // F22215 · t44
  function make22215(env) {
    return H.capture(function t44() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r1 = r1[35];
      r2 = r1.current;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r2.scan;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22216 · t45
  function make22216(env) {
    return H.capture(function t45() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r1 = r1[35];
      r2 = r1.current;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = r2.resetCredentials;
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22217 · t48
  function make22217(env) {
    return H.capture(function t48() {
      const value = env[28];
      return value(null);
    }, env);
  }

  // F22218 · t58
  function make22218(env) {
    return H.capture(function t58() {
      const value = env[33];
      value();
      return void 0;
    }, env);
  }

  // F22219 · t60
  function make22219(env) {
    return H.capture(function t60() {
      const value = env[28];
      return value(null);
    }, env);
  }

  // F22220 · t65
  function make22220(env) {
    return H.capture(function t65() {
      const value = env[33];
      value();
      return void 0;
    }, env);
  }

  // F22221 · t74
  function make22221(env) {
    return H.capture(function t74() {
      const value = env[12];
      return value(false);
    }, env);
  }

  // F22222 · t76
  function make22222(env) {
    return H.capture(function t76() {
      const value = env[13];
      return value(false);
    }, env);
  }

  // F22223 · onBack
  function make22223(env) {
    return H.capture(function onBack() {
      const value = env[25];
      return value(null);
    }, env);
  }

  // F22224 · onBack
  function make22224(env) {
    return H.capture(function onBack() {
      const value = env[25];
      return value(null);
    }, env);
  }

  // F22225
  function make22225(env) {
    return H.capture(function fn22225() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make31579(scope));
    }, env);
  }

  // F22226 · onBack
  function make22226(env) {
    return H.capture(function onBack() {
      const value = env[26];
      return value(false);
    }, env);
  }

  // F22227
  function make22227(env) {
    return H.capture(function fn22227(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r0 = {id: null, name: null};
      r1 = r2.deviceId;
      r0.id = r1;
      r1 = env;
      r3 = r1[22];
      r1 = r2.deviceId;
      r1 = r3[r1];
      if (!(r1)) {
        r1 = r2.name;
      }
      r0.name = r1;
      return r0;
    }, env);
  }

  // F22228 · onBack
  function make22228(env) {
    return H.capture(function onBack() {
      const value = env[26];
      return value(false);
    }, env);
  }

  // F31560
  function make31560(env) {
    return H.capture(function fn31560(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make36419(scope));
    }, env);
  }

  // F31561 · t1
  function make31561(env) {
    return H.capture(function t1(arg1) {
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

  // F31562
  function make31562(env) {
    return H.capture(function fn31562(arg1) {
      var r0, r1, r2, r3, r4, r5;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r1 = arg1;
            r2 = r1.key;
            r4 = env.p;
            r4 = r4[17];
            if (!(r2 === r4)) { block = 49; continue; }
            r2 = r1.width;
            r5 = r3[0];
            r0 = 0.5;
            r0 = r5 - r0;
            if (r2 >= r0) { block = 69; continue; }
          case 49:
            r2 = {key: null, width: null};
            r2.key = r4;
            r3 = r3[0];
            r2.width = r3;
            return r2;
          case 69:
            return r1;
        }
      }
    }, env);
  }

  // F31563
  function make31563(env) {
    return H.capture(function fn31563(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = r1.key;
            r3 = env.p;
            r4 = r3[17];
            if (r2 === r4) { block = 31; continue; }
            r2 = [0];
            block = 37; continue;
          case 31:
            r2 = r1.widths;
          case 37:
            r3 = env;
            r5 = r1.key;
            if (!(r5 === r4)) { block = 93; continue; }
            r5 = globalThis;
            r6 = H.globalValue("Math");
            r5 = r6.abs;
            r7 = r2[0];
            r2 = r3[0];
            r2 = r7 - r2;
            r2 = Reflect.apply(r5, r6, [r2]);
            r0 = 0.5;
            if (r2 < r0) { block = 121; continue; }
          case 93:
            r2 = {key: null, widths: null};
            r2.key = r4;
            r4 = r3[0];
            r3 = [];
            r3[0] = r4;
            r2.widths = r3;
            return r2;
          case 121:
            return r1;
        }
      }
    }, env);
  }

  // F31564
  function make31564(env) {
    return H.capture(function fn31564() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make36420(scope));
    }, env);
  }

  // F31565 · saveRemark
  function make31565(env) {
    return H.capture(function saveRemark() {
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

  // F31566
  function make31566(env) {
    return H.capture(function fn31566() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36421(scope));
    }, env);
  }

  // F31567 · handlePaired
  function make31567(env) {
    return H.capture(function handlePaired(arg1) {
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

  // F31568
  function make31568(env) {
    return H.capture(function fn31568(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make36422(scope));
    }, env);
  }

  // F31569 · onLayout
  function make31569(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[21];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      return value(get_width);
    }, env);
  }

  // F31570 · onPress
  function make31570(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[25];
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      return value(get_deviceId);
    }, env);
  }

  // F31571 · onLayout
  function make31571(env) {
    return H.capture(function onLayout(arg1) {
      const value = env[18];
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      return value(get_width);
    }, env);
  }

  // F31572 · onPress
  function make31572(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[32];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F31573 · label
  function make31573(env) {
    return H.capture(function label(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env.p;
      r4 = r1[9];
      r3 = {name: null};
      r1 = env;
      r1 = r1[0];
      r1 = r1.name;
      r3.name = r1;
      r0 = void 0;
      r1 = arg1;
      if (!(r1)) {
        r1 = "devices.switch.a11yEnable";
        r1 = Reflect.apply(r4, r0, [r1, r3]);
      } else {
        r2 = "devices.switch.a11yDisable";
        r1 = Reflect.apply(r4, r0, [r2, r3]);
      }
      return r1;
    }, env);
  }

  // F31574 · onCommit
  function make31574(env) {
    return H.capture(function onCommit(arg1) {
      const get_p = env.p;
      const value = get_p[3];
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      return value(get_deviceId, arg1);
    }, env);
  }

  // F31575 · onError
  function make31575(env) {
    return H.capture(function onError(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = r1[11];
      r4 = r1[9];
      r0 = void 0;
      r1 = arg2;
      if (!(r1)) {
        r1 = "devices.toggle.disableFailed";
        r3 = Reflect.apply(r4, r0, [r1]);
        r5 = r4;
      } else {
        r1 = "devices.toggle.enableFailed";
        r3 = Reflect.apply(r4, r0, [r1]);
        r5 = r4;
      }
      r4 = arg1;
      r1 = {title: null, message: null};
      r1.title = r3;
      r3 = env.p;
      r6 = r3[0];
      r3 = r3[1];
      r3 = r3[27];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r3.errMsg;
      r3 = Reflect.apply(r3, r0, [r4, r5]);
      r1.message = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F31576 · onPress
  function make31576(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[31];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F31577
  function make31577(env) {
    return H.capture(function fn31577(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make36423(scope));
    }, env);
  }

  // F31578 · t77
  function make31578(env) {
    return H.capture(function t77(arg1) {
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

  // F31579 · ?anon_0_
  function make31579(env) {
    return H.capture(function fn31579() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 397; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 360; continue; }
              handler = 349;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 218; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 349;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 349;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 121:
              handler = 349;
              if (r3 === r5) { block = 209; continue; }
              if (r3 === r4) { block = 190; continue; }
              r7 = r1[0];
              r10 = r7[5];
              r7 = null;
              r8 = r10 == r7;
              r9 = void 0;
              r7 = void 0;
              if (r8) { block = 163; continue; }
              r8 = r1[0];
              r8 = r8[24];
              r7 = Reflect.apply(r10, r9, [r8]);
            case 163:
              handler = 349;
              r1[1] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 190:
              handler = 349;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 209:
              handler = 349;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 218:
              handler = 349;
              r5 = 1;
              if (r3 === r5) { block = 340; continue; }
              if (r3 === r4) { block = 321; continue; }
              r11 = env.p;
              r1[0] = r11;
              r7 = r11.p;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[37];
              r10 = void 0;
              r7 = Reflect.apply(r8, r10, [r7]);
              r9 = r7.updateDevice;
              r8 = r11[24];
              r7 = {session: null};
              r11 = r11[34];
              r11 = r11.session;
              r7.session = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 321:
              handler = 349;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 340:
              handler = 349;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 349:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 360:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 395; continue; }
              if (r3 === r4) { block = 383; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 383:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 395:
              handler = -1;
              throw r0;
            case 397:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36419 · ?anon_0_
  function make36419(env) {
    return H.capture(function fn36419(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 250; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 213; continue; }
              handler = 202;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 202;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 202;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 202;
              r5 = 1;
              if (r3 === r5) { block = 193; continue; }
              if (r3 === r4) { block = 174; continue; }
              r9 = r1[0];
              r7 = env.p;
              r7 = r7.p;
              r8 = r7[0];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 174:
              handler = 202;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 193:
              handler = 202;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 202:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 213:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 248; continue; }
              if (r3 === r4) { block = 236; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 236:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 248:
              handler = -1;
              throw r0;
            case 250:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36420 · ?anon_0_
  function make36420(env) {
    return H.capture(function fn36420() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 426; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 389; continue; }
              handler = 378;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 211; continue; }
              r5 = 1;
              if (r5 === r7) { block = 102; continue; }
              if (r3 === r5) { block = 93; continue; }
              if (!(r3 === r4)) { block = 113; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 93:
              handler = 378;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 102:
              handler = 378;
              if (r3 === r5) { block = 202; continue; }
              if (r3 === r4) { block = 183; continue; }
              if (r0) { block = 132; continue; }
            case 113:
              handler = 378;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 132:
              handler = 378;
              r7 = r1[0];
              r9 = r7[1];
              r7 = r7[0];
              r8 = r7.deviceId;
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[1] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 183:
              handler = 378;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 202:
              handler = 378;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 211:
              handler = 378;
              r5 = 1;
              if (r3 === r5) { block = 369; continue; }
              if (r3 === r4) { block = 350; continue; }
              r10 = env.p;
              r1[0] = r10;
              r7 = r10.p;
              r9 = r7[10];
              r8 = {title: null, message: null, confirmText: null, destructive: true};
              r11 = r7[9];
              r12 = "devices.delete.title";
              r7 = void 0;
              r12 = Reflect.apply(r11, r7, [r12]);
              r8.title = r12;
              r12 = {name: null};
              r10 = r10[0];
              r10 = r10.name;
              r12.name = r10;
              r10 = "devices.delete.message";
              r10 = Reflect.apply(r11, r7, [r10, r12]);
              r8.message = r10;
              r10 = "common.delete";
              r10 = Reflect.apply(r11, r7, [r10]);
              r8.confirmText = r10;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 350:
              handler = 378;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 369:
              handler = 378;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 378:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 389:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 424; continue; }
              if (r3 === r4) { block = 412; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 412:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 424:
              handler = -1;
              throw r0;
            case 426:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F36421 · ?anon_0_
  function make36421(env) {
    return H.capture(function fn36421() {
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
              if (r0 === r4) { block = 633; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = void 0;
              r12 = null;
              r11 = "";
              r10 = env.p;
              r9 = r10.p;
              r8 = "devices.remark.failedTitle";
              if (r15 === r7) { block = 599; continue; }
            case 63:
              handler = 564;
              r2 = r4;
              r1[5] = r4;
              r15 = r1[4];
              if (r14 === r15) { block = 327; continue; }
              if (r5 === r15) { block = 190; continue; }
              if (r4 === r15) { block = 135; continue; }
              if (r3 === r5) { block = 126; continue; }
              if (r3 === r4) { block = 103; continue; }
              r1[3] = r14;
              block = 143; continue;
            case 103:
              handler = 564;
              r1[3] = r14;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 126:
              handler = 564;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 135:
              handler = 564;
              if (r3 === r5) { block = 181; continue; }
              if (r3 === r4) { block = 162; continue; }
            case 143:
              handler = 564;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 162:
              handler = 564;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 181:
              handler = 564;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 190:
              handler = 564;
              r17 = r1[0];
              r18 = r1[1];
              r15 = r1[2];
              r6 = r15;
              r1[3] = r14;
              r17[3] = r15;
              r19 = r18.p;
              r16 = r19[23];
              r15 = make38220(r17);
              r15 = Reflect.apply(r16, r13, [r15]);
              r16 = r19[11];
              r15 = {title: null, message: null};
              r19 = r19[9];
              r20 = Reflect.apply(r19, r13, [r8]);
              r15.title = r20;
              r18 = r18.p.p;
              r20 = r18[0];
              r18 = r18[1];
              r18 = r18[27];
              r18 = Reflect.apply(r20, r13, [r18]);
              r18 = r18.errMsg;
              r17 = r17[3];
              r17 = Reflect.apply(r18, r13, [r17, r19]);
              r15.message = r17;
              r16 = Reflect.apply(r16, r13, [r15]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 327:
              handler = 564;
              if (r3 === r5) { block = 555; continue; }
              if (r3 === r4) { block = 536; continue; }
              r1[1] = r10;
              r18 = H.scope(null);
              r1[0] = r18;
              r18[0] = r13;
              r18[1] = r13;
              r18[2] = r13;
              r18[3] = r13;
              r15 = r9[27];
              if (!r15) { block = 385; continue; }
              r17 = r9[1];
              if (r17) { block = 404; continue; }
            case 385:
              handler = 564;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 404:
              handler = 564;
              r18[0] = r15;
              r19 = r9[29];
              r16 = r19.trim;
              r16 = Reflect.apply(r16, r19, []);
              r18[1] = r16;
              r20 = r9[22];
              r19 = r15.deviceId;
              r19 = r20[r19];
              if (r19) { block = 444; continue; }
              r19 = r11;
            case 444:
              handler = 564;
              r18[2] = r19;
              r20 = r9[28];
              r20 = Reflect.apply(r20, r13, [r12]);
              if (r16 === r19) { block = 517; continue; }
              r19 = r9[23];
              r18 = make38219(r18);
              r18 = Reflect.apply(r19, r13, [r18]);
              r1[3] = r5;
              r15 = r15.deviceId;
              r16 = Reflect.apply(r17, r13, [r15, r16]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 517:
              handler = 564;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 536:
              handler = 564;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 555:
              handler = 564;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 564:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[2] = r15;
              r15 = r1[3];
              if (r14 === r15) { block = 590; continue; }
              r1[4] = r5;
              block = 63; continue;
            case 590:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 599:
              handler = -1;
              if (r3 === r5) { block = 631; continue; }
              if (r3 === r4) { block = 619; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 619:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 631:
              handler = -1;
              throw r0;
            case 633:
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

  // F36422 · ?anon_0_
  function make36422(env) {
    return H.capture(function fn36422(arg1) {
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
              if (r0 === r4) { block = 525; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 488; continue; }
              handler = 477;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 343; continue; }
              r5 = 1;
              if (r5 === r7) { block = 253; continue; }
              if (r3 === r5) { block = 244; continue; }
              if (r3 === r4) { block = 225; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8.p.p;
              r11 = r9[0];
              r9 = r9[1];
              r10 = r9[29];
              r9 = void 0;
              r10 = Reflect.apply(r11, r9, [r10]);
              r10 = r10.showToast;
              r8 = r8.p;
              r13 = r8[9];
              r7 = r7[0];
              r11 = r7.name;
              if (r11) { block = 152; continue; }
              r7 = r1[1];
              r7 = r7[0];
              r11 = r7.instanceId;
            case 152:
              handler = 477;
              r8 = {text: null};
              r12 = {name: null};
              r7 = r1[2];
              r12.name = r11;
              r11 = "devices.added";
              r11 = Reflect.apply(r13, r9, [r11, r12]);
              r8.text = r11;
              r8 = Reflect.apply(r10, r9, [r8]);
              r7 = r7.p;
              r8 = r7[36];
              r7 = null;
              r7 = Reflect.apply(r8, r9, [r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 225:
              handler = 477;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 244:
              handler = 477;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 253:
              handler = 477;
              if (r3 === r5) { block = 334; continue; }
              if (r3 === r4) { block = 315; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r8 = r8.p;
              r9 = r8[0];
              r8 = r7[0];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 315:
              handler = 477;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 334:
              handler = 477;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 343:
              handler = 477;
              r5 = 1;
              if (r3 === r5) { block = 468; continue; }
              if (r3 === r4) { block = 449; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r10 = r1[0];
              r8[0] = r10;
              r8 = r7.p.p;
              r11 = r8[0];
              r8 = r8[1];
              r8 = r8[28];
              r9 = void 0;
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.verifyPairedSession;
              r7 = r7.p;
              r7 = r7[9];
              r7 = Reflect.apply(r8, r9, [r10, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 449:
              handler = 477;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 468:
              handler = 477;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 477:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 488:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 523; continue; }
              if (r3 === r4) { block = 511; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 511:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 523:
              handler = -1;
              throw r0;
            case 525:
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

  // F36423 · ?anon_0_
  function make36423(env) {
    return H.capture(function fn36423(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 250; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 213; continue; }
              handler = 202;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 202;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 202;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 202;
              r5 = 1;
              if (r3 === r5) { block = 193; continue; }
              if (r3 === r4) { block = 174; continue; }
              r9 = r1[0];
              r7 = env.p;
              r7 = r7.p;
              r8 = r7[0];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 174:
              handler = 202;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 193:
              handler = 202;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 202:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 213:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 248; continue; }
              if (r3 === r4) { block = 236; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 236:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 248:
              handler = -1;
              throw r0;
            case 250:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38219
  function make38219(env) {
    return H.capture(function fn38219(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      const value3 = env[1];
      H.own(value, get_deviceId, value3, true);
      return value;
    }, env);
  }

  // F38220
  function make38220(env) {
    return H.capture(function fn38220(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      const value3 = env[2];
      H.own(value, get_deviceId, value3, true);
      return value;
    }, env);
  }

  return make1282(void 0);
};
