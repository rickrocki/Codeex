// Metro 2708 · RightPanelInner
module.exports = function(H) {
  // F2709
  function make2709(env) {
    return H.capture(function module2708(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.RightPanel = void 0;
      exports.default = void 0;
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
      const get_default8 = value7.default;
      const get_memo = get_default8.memo;
      const value25 = make17998(scope);
      const fn_RightPanelInner = make17997(scope);
      const value26 = Reflect.apply(get_memo, get_default8, [fn_RightPanelInner, value25]);
      exports.RightPanel = value26;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value27 = {fileDetails: null, root: null, body: null, filterRow: null, filterInput: null, filterClear: null, backSeat: null, folderForm: null, folderInput: null, folderButton: null, folderButtonOff: null, folderButtonText: null};
      const value28 = {fontSize: 12, paddingHorizontal: 12, paddingBottom: 8};
      value27.fileDetails = value28;
      const value29 = {flex: 1};
      value27.root = value29;
      const value30 = {flex: 1};
      value27.body = value30;
      const value31 = {flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 10, paddingVertical: 6, borderBottomWidth: null};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value31.borderBottomWidth = get_hairlineWidth;
      value27.filterRow = value31;
      const value32 = {flex: 1, minHeight: 32, borderRadius: 8, borderWidth: null, paddingHorizontal: 8, paddingVertical: 4, fontSize: 13};
      const get_StyleSheet3 = imported5.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value32.borderWidth = get_hairlineWidth2;
      value27.filterInput = value32;
      const value33 = {fontSize: 14, paddingHorizontal: 4};
      value27.filterClear = value33;
      const value34 = {marginLeft: -12};
      value27.backSeat = value34;
      const value35 = {paddingHorizontal: 12, paddingBottom: 8, gap: 10};
      value27.folderForm = value35;
      const value36 = {minHeight: 40, fontSize: 14, paddingHorizontal: 10, borderRadius: 10, borderWidth: null};
      const get_StyleSheet4 = imported5.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value36.borderWidth = get_hairlineWidth3;
      value27.folderInput = value36;
      const value37 = {minHeight: 40, borderRadius: 10, alignItems: "center", justifyContent: "center"};
      value27.folderButton = value37;
      const value38 = {opacity: 0.4};
      value27.folderButtonOff = value38;
      const value39 = {fontSize: 14, fontWeight: "600"};
      value27.folderButtonText = value39;
      const value40 = Reflect.apply(get_create, get_StyleSheet, [value27]);
      scope[11] = value40;
      exports.default = value26;
      return void 0;
    }, env);
  }

  // F17997 · RightPanelInner
  function make17997(env) {
    return H.capture(function RightPanelInner(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.scope(env);
            r6 = arg1;
            r12 = r6.onNavigate;
            r5[0] = r12;
            r19 = r6.activeChat;
            r0 = void 0;
            if (!(r19 === r0)) { block = 30; continue; }
            r19 = null;
          case 30:
            r13 = env;
            r11 = r6.devices;
            r16 = r6.deviceApis;
            r18 = r6.api;
            r5[1] = r0;
            r5[2] = r0;
            r5[3] = r0;
            r5[4] = r0;
            r5[5] = r0;
            r5[6] = r0;
            r5[7] = r0;
            r5[8] = r0;
            r5[9] = r0;
            r5[10] = r0;
            r5[11] = r0;
            r5[12] = r0;
            r5[13] = r0;
            r5[14] = r0;
            r5[15] = r0;
            r5[16] = r0;
            r5[17] = r0;
            r5[18] = r0;
            r5[19] = r0;
            r5[20] = r0;
            r5[21] = r0;
            r5[22] = r0;
            r5[23] = r0;
            r5[24] = r0;
            r5[25] = r0;
            r5[26] = r0;
            r5[27] = r0;
            r5[28] = r0;
            r5[29] = r0;
            r5[30] = r0;
            r5[31] = r0;
            r5[32] = r0;
            r5[33] = r0;
            r5[34] = r0;
            r5[35] = r0;
            r5[36] = r0;
            r5[37] = r0;
            r5[38] = r0;
            r5[39] = r0;
            r5[40] = r0;
            r9 = r13[0];
            r8 = r13[1];
            r6 = r8[11];
            r6 = Reflect.apply(r9, r0, [r6]);
            r7 = r6.useActionTraceRegion;
            r6 = "right-panel";
            r6 = Reflect.apply(r7, r0, [r6]);
            r6 = r8[12];
            r6 = Reflect.apply(r9, r0, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r0, []);
            r15 = r6.colors;
            r5[1] = r15;
            r14 = r13[3];
            r10 = r14.useMemo;
            r7 = [];
            r7[0] = r15;
            r6 = make28520(r5);
            r45 = Reflect.apply(r10, r0, [r6, r7]);
            r5[2] = r45;
            r6 = r8[14];
            r6 = Reflect.apply(r9, r0, [r6]);
            r6 = r6.useT;
            r37 = Reflect.apply(r6, r0, []);
            r5[3] = r37;
            r6 = r8[15];
            r6 = Reflect.apply(r9, r0, [r6]);
            r6 = r6.useDialog;
            r6 = Reflect.apply(r6, r0, []);
            r23 = r6.confirm;
            r5[4] = r23;
            r6 = r8[16];
            r6 = Reflect.apply(r9, r0, [r6]);
            r6 = r6.useRightPanel;
            r6 = Reflect.apply(r6, r0, []);
            r5[5] = r6;
            r10 = r6.entry;
            r5[6] = r10;
            r2 = null;
            r1 = r19 == r2;
            r7 = void 0;
            if (r1) { block = 404; continue; }
            r7 = r19.cwd;
          case 404:
            if (!(r7 == r2)) { block = 412; continue; }
            r7 = "";
          case 412:
            r5[7] = r7;
            r17 = r8[17];
            r17 = Reflect.apply(r9, r0, [r17]);
            r17 = r17.browseStartOf;
            r40 = Reflect.apply(r17, r0, [r7]);
            r42 = r7;
            r33 = null;
            if (!r19) { block = 597; continue; }
            r24 = r19.deviceId;
            if (!(r24 == r2)) { block = 460; continue; }
            r24 = "";
          case 460:
            r7 = {key: null, api: null, startPath: null, missing: null, sessionId: null, deviceId: null};
            r22 = r19.sessionId;
            r17 = globalThis;
            r17 = H.globalValue("HermesInternal");
            r21 = r17.concat;
            r20 = ":";
            r17 = "session:";
            r17 = Reflect.apply(r21, r17, [r24, r20, r22]);
            r7.key = r17;
            r20 = r19.deviceId;
            r17 = r18;
            if (!r20) { block = 547; continue; }
            r1 = r16 == r2;
            r20 = void 0;
            if (r1) { block = 544; continue; }
            r22 = r16.get;
            r21 = r19.deviceId;
            r20 = Reflect.apply(r22, r16, [r21]);
          case 544:
            r17 = r20;
          case 547:
            r7.api = r17;
            r17 = r40.path;
            r7.startPath = r17;
            r17 = r40.missing;
            r7.missing = r17;
            r17 = r19.sessionId;
            r7.sessionId = r17;
            r17 = r19.deviceId;
            if (!(r17 == r2)) { block = 590; continue; }
            r17 = null;
          case 590:
            r7.deviceId = r17;
            r33 = r7;
          case 597:
            r20 = r6.filesDeviceId;
            r7 = null;
            if (r33) { block = 681; continue; }
            r7 = null;
            if (!r20) { block = 681; continue; }
            r17 = {key: null, api: null, startPath: void 0, missing: false, sessionId: null, deviceId: null};
            r21 = globalThis;
            r21 = H.globalValue("HermesInternal");
            r22 = r21.concat;
            r21 = "device:";
            r21 = Reflect.apply(r22, r21, [r20]);
            r17.key = r21;
            r1 = r16 == r2;
            r21 = void 0;
            if (r1) { block = 670; continue; }
            r22 = r16.get;
            r21 = Reflect.apply(r22, r16, [r20]);
          case 670:
            r17.api = r21;
            r17.deviceId = r20;
            r7 = r17;
          case 681:
            r5[8] = r7;
            if (!(r33 == r2)) { block = 692; continue; }
            r33 = r7;
          case 692:
            r5[9] = r33;
            r1 = r33 == r2;
            r17 = void 0;
            if (r1) { block = 710; continue; }
            r17 = r33.key;
          case 710:
            if (!(r17 == r2)) { block = 716; continue; }
            r17 = null;
          case 716:
            r5[10] = r17;
            r22 = "";
            r7 = r22;
            if (!r19) { block = 806; continue; }
            r1 = r33 == r2;
            r20 = void 0;
            if (r1) { block = 744; continue; }
            r20 = r33.api;
          case 744:
            r7 = r22;
            if (!r20) { block = 806; continue; }
            r20 = r8[18];
            r20 = Reflect.apply(r9, r0, [r20]);
            r21 = r20.draftKeyOf;
            r20 = r8[19];
            r20 = Reflect.apply(r9, r0, [r20]);
            r24 = r20.sessionDeviceId;
            r20 = r33.api;
            r20 = r20.session;
            r20 = Reflect.apply(r24, r0, [r20]);
            r19 = r19.sessionId;
            r7 = Reflect.apply(r21, r0, [r20, r19]);
          case 806:
            r5[11] = r7;
            r21 = r14.useSyncExternalStore;
            r7 = r8[20];
            r7 = Reflect.apply(r9, r0, [r7]);
            r20 = r7.subscribeDirectoryComposers;
            r19 = make28522(r0);
            r7 = make28521(r5);
            r36 = Reflect.apply(r21, r0, [r20, r7, r19]);
            r5[12] = r36;
            r20 = r14.useCallback;
            r19 = [];
            r19[0] = r36;
            r19[1] = r12;
            r19[2] = r37;
            r7 = make28523(r5);
            r44 = Reflect.apply(r20, r0, [r7, r19]);
            r5[13] = r44;
            r20 = r14.useEffect;
            r19 = [];
            r19[0] = r10;
            r19[1] = r17;
            r7 = make28524(r5);
            r7 = Reflect.apply(r20, r0, [r7, r19]);
            r20 = r14.useEffect;
            r19 = [];
            r7 = make28525(r13);
            r7 = Reflect.apply(r20, r0, [r7, r19]);
            r20 = r14.useEffect;
            r19 = [];
            r19[0] = r10;
            r7 = make28526(r5);
            r7 = Reflect.apply(r20, r0, [r7, r19]);
            r7 = r6.filesTargetKey;
            if (r7 === r17) { block = 987; continue; }
            r1 = r33 == r2;
            r19 = void 0;
            if (r1) { block = 985; continue; }
            r19 = r33.startPath;
          case 985:
            block = 1018; continue;
          case 987:
            r7 = r6.filesPath;
            if (!(r7 == r2)) { block = 1015; continue; }
            r1 = r33 == r2;
            r17 = void 0;
            if (r1) { block = 1012; continue; }
            r17 = r33.startPath;
          case 1012:
            r7 = r17;
          case 1015:
            r19 = r7;
          case 1018:
            r5[14] = r19;
            r7 = "files";
            r1 = r10 === r7;
            if (!r1) { block = 1037; continue; }
            r1 = r33 !== r2;
          case 1037:
            r5[15] = r1;
            r7 = r8[25];
            r7 = Reflect.apply(r9, r0, [r7]);
            r17 = r7.useDirectoryListing;
            r3 = r33 == r2;
            r20 = void 0;
            if (r3) { block = 1070; continue; }
            r20 = r33.api;
          case 1070:
            if (!(r20 == r2)) { block = 1076; continue; }
            r20 = null;
          case 1076:
            r7 = {api: null, path: null, sessionId: null, enabled: null, missing: null, identity: null};
            r7.api = r20;
            r7.path = r19;
            r3 = r33 == r2;
            r20 = void 0;
            if (r3) { block = 1108; continue; }
            r20 = r33.sessionId;
          case 1108:
            if (!(r20 == r2)) { block = 1114; continue; }
            r20 = null;
          case 1114:
            r7.sessionId = r20;
            r7.enabled = r1;
            r3 = r33 == r2;
            r20 = void 0;
            if (r3) { block = 1137; continue; }
            r20 = r33.missing;
          case 1137:
            if (!(r20 == r2)) { block = 1143; continue; }
            r20 = false;
          case 1143:
            r7.missing = r20;
            r3 = r33 == r2;
            r20 = void 0;
            if (r3) { block = 1161; continue; }
            r20 = r33.key;
          case 1161:
            if (!(r20 == r2)) { block = 1168; continue; }
            r20 = r22;
          case 1168:
            r7.identity = r20;
            r7 = Reflect.apply(r17, r0, [r7]);
            r43 = r7.listing;
            r5[16] = r43;
            r53 = r7.loading;
            r52 = r7.notice;
            r51 = r7.reason;
            r49 = r7.reload;
            r5[17] = r49;
            r20 = r14.useEffect;
            r17 = [];
            r17[0] = r1;
            r1 = r43 == r2;
            r7 = void 0;
            if (r1) { block = 1241; continue; }
            r7 = r43.path;
          case 1241:
            r17[1] = r7;
            r17[2] = r19;
            r1 = r33 == r2;
            r21 = void 0;
            if (r1) { block = 1263; continue; }
            r21 = r33.api;
          case 1263:
            r7 = make28527(r5);
            r17[3] = r21;
            r7 = Reflect.apply(r20, r0, [r7, r17]);
            r7 = r14.useState;
            r20 = Reflect.apply(r7, r0, [r22]);
            r17 = r20;
            r7 = H.begin(r17);
            r20 = r17;
            step = H.next(r7); if (step) { r20 = step.value; } else { r7 = r20 = void 0; };
            r21 = r7;
            r1 = r21 === r0;
            r50 = void 0;
            if (r1) { block = 1316; continue; }
            r50 = r20;
          case 1316:
            r56 = void 0;
            if (r1) { block = 1346; continue; }
            step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
            r20 = r7;
            r3 = r20 === r0;
            r56 = void 0;
            r1 = r3;
            if (r3) { block = 1346; continue; }
            r56 = r17;
            r1 = r3;
          case 1346:
            r5[18] = r56;
            if (r1) { block = 1356; continue; }
            H.close(r7, false);
          case 1356:
            r7 = r14.useState;
            r17 = Reflect.apply(r7, r0, [r2]);
            r20 = r17;
            r7 = H.begin(r20);
            r17 = r20;
            step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
            r21 = r7;
            r1 = r21 === r0;
            r31 = void 0;
            if (r1) { block = 1394; continue; }
            r31 = r17;
          case 1394:
            r17 = void 0;
            if (r1) { block = 1424; continue; }
            step = H.next(r7); if (step) { r20 = step.value; } else { r7 = r20 = void 0; };
            r21 = r7;
            r3 = r21 === r0;
            r17 = void 0;
            r1 = r3;
            if (r3) { block = 1424; continue; }
            r17 = r20;
            r1 = r3;
          case 1424:
            r5[19] = r17;
            if (r1) { block = 1434; continue; }
            H.close(r7, false);
          case 1434:
            r7 = r14.useState;
            r17 = Reflect.apply(r7, r0, [r2]);
            r20 = r17;
            r7 = H.begin(r20);
            r17 = r20;
            step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
            r21 = r7;
            r1 = r21 === r0;
            r39 = void 0;
            if (r1) { block = 1472; continue; }
            r39 = r17;
          case 1472:
            r17 = void 0;
            if (r1) { block = 1502; continue; }
            step = H.next(r7); if (step) { r20 = step.value; } else { r7 = r20 = void 0; };
            r21 = r7;
            r3 = r21 === r0;
            r17 = void 0;
            r1 = r3;
            if (r3) { block = 1502; continue; }
            r17 = r20;
            r1 = r3;
          case 1502:
            r5[20] = r17;
            if (r1) { block = 1512; continue; }
            H.close(r7, false);
          case 1512:
            r7 = r14.useState;
            r20 = Reflect.apply(r7, r0, [r2]);
            r17 = r20;
            r7 = H.begin(r17);
            r20 = r17;
            step = H.next(r7); if (step) { r20 = step.value; } else { r7 = r20 = void 0; };
            r21 = r7;
            r1 = r21 === r0;
            r27 = void 0;
            if (r1) { block = 1550; continue; }
            r27 = r20;
          case 1550:
            r5[21] = r27;
            r41 = void 0;
            if (r1) { block = 1584; continue; }
            step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
            r20 = r7;
            r3 = r20 === r0;
            r41 = void 0;
            r1 = r3;
            if (r3) { block = 1584; continue; }
            r41 = r17;
            r1 = r3;
          case 1584:
            r5[22] = r41;
            if (r1) { block = 1594; continue; }
            H.close(r7, false);
          case 1594:
            r7 = r14.useState;
            r17 = Reflect.apply(r7, r0, [r2]);
            r20 = r17;
            r7 = H.begin(r20);
            r17 = r20;
            step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
            r21 = r7;
            r1 = r21 === r0;
            r38 = void 0;
            if (r1) { block = 1632; continue; }
            r38 = r17;
          case 1632:
            r5[23] = r38;
            r17 = void 0;
            if (r1) { block = 1666; continue; }
            step = H.next(r7); if (step) { r20 = step.value; } else { r7 = r20 = void 0; };
            r21 = r7;
            r3 = r21 === r0;
            r17 = void 0;
            r1 = r3;
            if (r3) { block = 1666; continue; }
            r17 = r20;
            r1 = r3;
          case 1666:
            r5[24] = r17;
            if (r1) { block = 1676; continue; }
            H.close(r7, false);
          case 1676:
            r7 = r14.useState;
            r1 = false;
            r17 = Reflect.apply(r7, r0, [r1]);
            r20 = r17;
            r7 = H.begin(r20);
            r17 = r20;
            step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
            r21 = r7;
            r3 = r21 === r0;
            r32 = void 0;
            if (r3) { block = 1716; continue; }
            r32 = r17;
          case 1716:
            r5[25] = r32;
            r17 = void 0;
            if (r3) { block = 1750; continue; }
            step = H.next(r7); if (step) { r20 = step.value; } else { r7 = r20 = void 0; };
            r21 = r7;
            r4 = r21 === r0;
            r17 = void 0;
            r3 = r4;
            if (r4) { block = 1750; continue; }
            r17 = r20;
            r3 = r4;
          case 1750:
            r5[26] = r17;
            if (r3) { block = 1760; continue; }
            H.close(r7, false);
          case 1760:
            r7 = r14.useState;
            r17 = Reflect.apply(r7, r0, [r2]);
            r20 = r17;
            r7 = H.begin(r20);
            r17 = r20;
            step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
            r21 = r7;
            r3 = r21 === r0;
            r24 = void 0;
            if (r3) { block = 1798; continue; }
            r24 = r17;
          case 1798:
            r17 = void 0;
            if (r3) { block = 1828; continue; }
            step = H.next(r7); if (step) { r20 = step.value; } else { r7 = r20 = void 0; };
            r21 = r7;
            r4 = r21 === r0;
            r17 = void 0;
            r3 = r4;
            if (r4) { block = 1828; continue; }
            r17 = r20;
            r3 = r4;
          case 1828:
            r5[27] = r17;
            if (r3) { block = 1838; continue; }
            H.close(r7, false);
          case 1838:
            r7 = r14.useState;
            r17 = Reflect.apply(r7, r0, [r2]);
            r20 = r17;
            r7 = H.begin(r20);
            r17 = r20;
            step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
            r21 = r7;
            r3 = r21 === r0;
            r48 = void 0;
            if (r3) { block = 1876; continue; }
            r48 = r17;
          case 1876:
            r17 = void 0;
            if (r3) { block = 1906; continue; }
            step = H.next(r7); if (step) { r20 = step.value; } else { r7 = r20 = void 0; };
            r21 = r7;
            r4 = r21 === r0;
            r17 = void 0;
            r3 = r4;
            if (r4) { block = 1906; continue; }
            r17 = r20;
            r3 = r4;
          case 1906:
            r5[28] = r17;
            if (r3) { block = 1916; continue; }
            H.close(r7, false);
          case 1916:
            r7 = r14.useState;
            r17 = Reflect.apply(r7, r0, [r1]);
            r20 = r17;
            r7 = H.begin(r20);
            r17 = r20;
            step = H.next(r7); if (step) { r17 = step.value; } else { r7 = r17 = void 0; };
            r21 = r7;
            r3 = r21 === r0;
            r46 = void 0;
            if (r3) { block = 1954; continue; }
            r46 = r17;
          case 1954:
            r5[29] = r46;
            r17 = void 0;
            if (r3) { block = 1988; continue; }
            step = H.next(r7); if (step) { r20 = step.value; } else { r7 = r20 = void 0; };
            r21 = r7;
            r4 = r21 === r0;
            r17 = void 0;
            r3 = r4;
            if (r4) { block = 1988; continue; }
            r17 = r20;
            r3 = r4;
          case 1988:
            r5[30] = r17;
            if (r3) { block = 1998; continue; }
            H.close(r7, false);
          case 1998:
            r7 = r14.useRef;
            r7 = Reflect.apply(r7, r0, [r1]);
            r5[31] = r7;
            r20 = r14.useMemo;
            r1 = r33 == r2;
            r7 = void 0;
            if (r1) { block = 2031; continue; }
            r7 = r33.api;
          case 2031:
            r17 = [];
            r17[0] = r7;
            r1 = r33 == r2;
            r7 = void 0;
            if (r1) { block = 2053; continue; }
            r7 = r33.sessionId;
          case 2053:
            r17[1] = r7;
            r1 = r33 == r2;
            r21 = void 0;
            if (r1) { block = 2071; continue; }
            r21 = r33.deviceId;
          case 2071:
            r7 = make28528(r5);
            r17[2] = r21;
            r25 = Reflect.apply(r20, r0, [r7, r17]);
            r5[32] = r25;
            r21 = r14.useCallback;
            r17 = H.scope(r5);
            r17[0] = r0;
            r7 = r13[2];
            r26 = r7.default;
            r20 = make34850(r17);
            r20 = Reflect.apply(r26, r0, [r20]);
            r17[0] = r20;
            r20 = [];
            r20[0] = r25;
            r20[1] = r37;
            r17 = make34851(r17);
            r17 = Reflect.apply(r21, r0, [r17, r20]);
            r5[33] = r17;
            r21 = r14.useCallback;
            r17 = H.scope(r5);
            r17[0] = r0;
            r26 = r7.default;
            r20 = make34852(r17);
            r20 = Reflect.apply(r26, r0, [r20]);
            r17[0] = r20;
            r20 = [];
            r20[0] = r25;
            r20[1] = r37;
            r17 = make34853(r17);
            r17 = Reflect.apply(r21, r0, [r17, r20]);
            r5[34] = r17;
            r21 = r14.useCallback;
            r20 = r7.default;
            r17 = make28529(r5);
            r20 = Reflect.apply(r20, r0, [r17]);
            r1 = r43 == r2;
            r25 = void 0;
            if (r1) { block = 2252; continue; }
            r25 = r43.path;
          case 2252:
            r17 = [];
            r17[0] = r25;
            r17[1] = r19;
            r1 = r33 == r2;
            r25 = void 0;
            if (r1) { block = 2278; continue; }
            r25 = r33.api;
          case 2278:
            r17[2] = r25;
            r17[3] = r46;
            r17 = Reflect.apply(r21, r0, [r20, r17]);
            r5[35] = r17;
            r21 = r14.useCallback;
            r20 = r7.default;
            r17 = make28530(r5);
            r20 = Reflect.apply(r20, r0, [r17]);
            r17 = [];
            r17[0] = r38;
            r1 = r33 == r2;
            r25 = void 0;
            if (r1) { block = 2338; continue; }
            r25 = r33.api;
          case 2338:
            r17[1] = r25;
            r1 = r33 == r2;
            r25 = void 0;
            if (r1) { block = 2356; continue; }
            r25 = r33.sessionId;
          case 2356:
            r17[2] = r25;
            r1 = r43 == r2;
            r25 = void 0;
            if (r1) { block = 2374; continue; }
            r25 = r43.path;
          case 2374:
            r17[3] = r25;
            r17[4] = r19;
            r17[5] = r49;
            r17[6] = r37;
            r17 = Reflect.apply(r21, r0, [r20, r17]);
            r5[36] = r17;
            r21 = r14.useCallback;
            r17 = H.scope(r5);
            r17[0] = r0;
            r25 = r7.default;
            r20 = make34856(r17);
            r20 = Reflect.apply(r25, r0, [r20]);
            r17[0] = r20;
            r1 = r33 == r2;
            r25 = void 0;
            if (r1) { block = 2449; continue; }
            r25 = r33.api;
          case 2449:
            r20 = [];
            r20[0] = r25;
            r1 = r33 == r2;
            r25 = void 0;
            if (r1) { block = 2471; continue; }
            r25 = r33.sessionId;
          case 2471:
            r17 = make34857(r17);
            r20[1] = r25;
            r20[2] = r23;
            r20[3] = r49;
            r20[4] = r37;
            r17 = Reflect.apply(r21, r0, [r17, r20]);
            r5[37] = r17;
            r17 = r14.useCallback;
            r14 = r7.default;
            r7 = make28531(r5);
            r14 = Reflect.apply(r14, r0, [r7]);
            r1 = r43 == r2;
            r20 = void 0;
            if (r1) { block = 2536; continue; }
            r20 = r43.path;
          case 2536:
            r7 = [];
            r7[0] = r20;
            r7[1] = r19;
            r1 = r33 == r2;
            r19 = void 0;
            if (r1) { block = 2562; continue; }
            r19 = r33.api;
          case 2562:
            r7[2] = r19;
            r1 = r33 == r2;
            r19 = void 0;
            if (r1) { block = 2580; continue; }
            r19 = r33.sessionId;
          case 2580:
            r7[3] = r19;
            r7[4] = r49;
            r7[5] = r37;
            r7 = Reflect.apply(r17, r0, [r14, r7]);
            r5[38] = r7;
            if (r10 === r2) { block = 5959; continue; }
            r7 = "extension";
            if (!(r10 === r7)) { block = 2630; continue; }
            r7 = r6.extensionPage;
            if (!(r7 === r2)) { block = 5662; continue; }
          case 2630:
            r1 = r27 == r2;
            r7 = void 0;
            if (r1) { block = 2644; continue; }
            r7 = r27.kind;
          case 2644:
            r34 = "file";
            r47 = null;
            if (!(r7 === r34)) { block = 2679; continue; }
            r7 = r8[26];
            r7 = Reflect.apply(r9, r0, [r7]);
            r10 = r7.panelPreviewMode;
            r7 = r27.name;
            r47 = Reflect.apply(r10, r0, [r7]);
          case 2679:
            r1 = r33 === r2;
            r5[40] = r47;
            r20 = r13[10];
            r14 = r20.jsxs;
            r25 = r13[4];
            r10 = r25.View;
            r7 = {style: null, children: null};
            r35 = r13[11];
            r19 = r35.root;
            r17 = [];
            r17[0] = r19;
            r19 = {backgroundColor: null};
            r21 = r15.sidebarBackground;
            r19.backgroundColor = r21;
            r17[1] = r19;
            r7.style = r17;
            r21 = r20.jsx;
            r17 = r13[7];
            r19 = r17.default;
            if (r1) { block = 2781; continue; }
            r17 = "misc.files.title";
            r23 = Reflect.apply(r37, r0, [r17]);
            block = 2790; continue;
          case 2781:
            r17 = "misc.files.pickDevice";
            r23 = Reflect.apply(r37, r0, [r17]);
          case 2790:
            r55 = make28534(r5);
            r17 = {title: null, topInset: 0, background: null, left: null};
            r17.title = r23;
            r23 = r15.sidebarBackground;
            r17.background = r23;
            r28 = r20.jsx;
            r26 = r25.View;
            r23 = {style: null, children: null};
            r29 = r35.backSeat;
            r23.style = r29;
            r54 = r20.jsx;
            r29 = r8[34];
            r29 = Reflect.apply(r9, r0, [r29]);
            r30 = r29.PageBackButton;
            r29 = {onPress: null, pressFeedback: true};
            r29.onPress = r55;
            r29 = Reflect.apply(r54, r0, [r30, r29]);
            r23.children = r29;
            r23 = Reflect.apply(r28, r0, [r26, r23]);
            r17.left = r23;
            r19 = Reflect.apply(r21, r0, [r19, r17]);
            r17 = [];
            r17[0] = r19;
            if (r1) { block = 3660; continue; }
            r23 = r20.jsxs;
            r21 = r25.View;
            r19 = {style: null, children: null};
            r26 = r35.body;
            r19.style = r26;
            r29 = r20.jsxs;
            r28 = r25.View;
            r26 = {style: null, children: null};
            r54 = r35.filterRow;
            r30 = [];
            r30[0] = r54;
            r54 = {borderBottomColor: null};
            r55 = r15.border;
            r54.borderBottomColor = r55;
            r30[1] = r54;
            r26.style = r30;
            r55 = r20.jsx;
            r30 = r13[6];
            r54 = r30.default;
            r30 = {style: null, value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, autoCapitalize: "none", autoCorrect: false, returnKeyType: "search", accessibilityLabel: null};
            r58 = r35.filterInput;
            r57 = [];
            r57[0] = r58;
            r58 = {color: null, borderColor: null, backgroundColor: null};
            r59 = r15.text;
            r58.color = r59;
            r59 = r15.border;
            r58.borderColor = r59;
            r59 = r15.surface;
            r58.backgroundColor = r59;
            r57[1] = r58;
            r30.style = r57;
            r30.value = r50;
            r30.onChangeText = r56;
            r56 = "misc.files.filterPlaceholder";
            r57 = Reflect.apply(r37, r0, [r56]);
            r30.placeholder = r57;
            r57 = r15.textMuted;
            r30.placeholderTextColor = r57;
            r56 = Reflect.apply(r37, r0, [r56]);
            r30.accessibilityLabel = r56;
            r54 = Reflect.apply(r55, r0, [r54, r30]);
            r30 = [];
            r30[0] = r54;
            r54 = null;
            if (!r50) { block = 3260; continue; }
            r57 = r20.jsx;
            r55 = r13[5];
            r56 = r55.default;
            r55 = {onPress: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r58 = make28535(r5);
            r55.onPress = r58;
            r58 = "misc.files.filterClear";
            r58 = Reflect.apply(r37, r0, [r58]);
            r55.accessibilityLabel = r58;
            r60 = r20.jsx;
            r58 = r13[9];
            r59 = r58.default;
            r58 = {style: null, children: "✕"};
            r62 = r35.filterClear;
            r61 = [];
            r61[0] = r62;
            r62 = {color: null};
            r63 = r15.textMuted;
            r62.color = r63;
            r61[1] = r62;
            r58.style = r61;
            r58 = Reflect.apply(r60, r0, [r59, r58]);
            r55.children = r58;
            r54 = Reflect.apply(r57, r0, [r56, r55]);
          case 3260:
            r30[1] = r54;
            r26.children = r30;
            r28 = Reflect.apply(r29, r0, [r28, r26]);
            r26 = [];
            r26[0] = r28;
            r30 = r20.jsx;
            r28 = r8[36];
            r28 = Reflect.apply(r9, r0, [r28]);
            r29 = r28.FileBrowserPane;
            r28 = {listing: null, loading: null, notice: null, reason: null, onRetry: null, onNavigate: null, showHidden: null, filter: null, onToggleHidden: null, onRefresh: null, onCreateFolder: null, writesPaused: null, onToggleWritesPaused: null, onUpload: null, uploading: null, onCancelUpload: null, canOpen: null, onOpenFile: null, onFileMenu: null, referenceKey: null, onReference: null, onProjectRoot: null, busyPath: null, failedPath: null, failedReason: null};
            r28.listing = r43;
            r28.loading = r53;
            r28.notice = r52;
            r28.reason = r51;
            r28.onRetry = r49;
            r51 = make28536(r5);
            r28.onNavigate = r51;
            r51 = r6.filesShowHidden;
            r28.showHidden = r51;
            r28.filter = r50;
            r50 = make28537(r5);
            r28.onToggleHidden = r50;
            r28.onRefresh = r49;
            r1 = r33 == r2;
            r50 = void 0;
            if (r1) { block = 3382; continue; }
            r50 = r33.api;
          case 3382:
            r49 = void 0;
            if (!r50) { block = 3392; continue; }
            r49 = make28538(r5);
          case 3392:
            r28.onCreateFolder = r49;
            r28.writesPaused = r46;
            r1 = r33 == r2;
            r49 = void 0;
            if (r1) { block = 3414; continue; }
            r49 = r33.api;
          case 3414:
            r46 = void 0;
            if (!r49) { block = 3424; continue; }
            r46 = make28539(r5);
          case 3424:
            r28.onToggleWritesPaused = r46;
            r1 = r33 == r2;
            r49 = void 0;
            if (r1) { block = 3442; continue; }
            r49 = r33.api;
          case 3442:
            r46 = void 0;
            if (!r49) { block = 3476; continue; }
            r49 = r8[28];
            r49 = Reflect.apply(r9, r0, [r49]);
            r49 = r49.canPickLocalFiles;
            r49 = Reflect.apply(r49, r0, []);
            r46 = void 0;
            if (!r49) { block = 3476; continue; }
            r46 = make28540(r5);
          case 3476:
            r28.onUpload = r46;
            r28.uploading = r48;
            r46 = void 0;
            if (r48 === r2) { block = 3495; continue; }
            r46 = make28541(r5);
          case 3495:
            r28.onCancelUpload = r46;
            r46 = r8[26];
            r46 = Reflect.apply(r9, r0, [r46]);
            r46 = r46.panelCanOpen;
            r28.canOpen = r46;
            r46 = make28542(r5);
            r28.onOpenFile = r46;
            r28.onFileMenu = r41;
            r28.referenceKey = r36;
            r41 = void 0;
            if (!r36) { block = 3543; continue; }
            r41 = r44;
          case 3543:
            r28.onReference = r41;
            r41 = r40.path;
            r40 = void 0;
            if (!r41) { block = 3582; continue; }
            r1 = r43 == r2;
            r41 = void 0;
            if (r1) { block = 3571; continue; }
            r41 = r43.path;
          case 3571:
            r40 = void 0;
            if (r41 === r42) { block = 3582; continue; }
            r40 = make28543(r5);
          case 3582:
            r28.onProjectRoot = r40;
            r28.busyPath = r31;
            r1 = r39 == r2;
            r31 = void 0;
            if (r1) { block = 3604; continue; }
            r31 = r39.path;
          case 3604:
            if (!(r31 == r2)) { block = 3610; continue; }
            r31 = null;
          case 3610:
            r28.failedPath = r31;
            r1 = r39 == r2;
            r31 = void 0;
            if (r1) { block = 3628; continue; }
            r31 = r39.reason;
          case 3628:
            if (!(r31 == r2)) { block = 3634; continue; }
            r31 = null;
          case 3634:
            r28.failedReason = r31;
            r28 = Reflect.apply(r30, r0, [r29, r28]);
            r26[1] = r28;
            r19.children = r26;
            r19 = Reflect.apply(r23, r0, [r21, r19]);
            block = 3759; continue;
          case 3660:
            if (r11 === r0) { block = 3725; continue; }
            r26 = r20.jsx;
            r21 = r8[35];
            r21 = Reflect.apply(r9, r0, [r21]);
            r23 = r21.DevicePickerList;
            r21 = {devices: null, onPick: null, pressFeedback: true};
            r21.devices = r11;
            r28 = r8[16];
            r28 = Reflect.apply(r9, r0, [r28]);
            r28 = r28.pickFilesDevice;
            r21.onPick = r28;
            r21 = Reflect.apply(r26, r0, [r23, r21]);
            block = 3756; continue;
          case 3725:
            r28 = r20.jsx;
            r26 = r25.View;
            r23 = {style: null};
            r29 = r35.body;
            r23.style = r29;
            r21 = Reflect.apply(r28, r0, [r26, r23]);
          case 3756:
            r19 = r21;
          case 3759:
            r17[1] = r19;
            r23 = r20.jsx;
            r19 = r8[13];
            r19 = Reflect.apply(r9, r0, [r19]);
            r21 = r19.BottomMenuModal;
            r19 = {visible: null, title: null, onCancel: null, children: null};
            r1 = r27 !== r2;
            r19.visible = r1;
            r1 = r27 == r2;
            r26 = void 0;
            if (r1) { block = 3815; continue; }
            r26 = r27.name;
          case 3815:
            r19.title = r26;
            r26 = make28544(r5);
            r19.onCancel = r26;
            r26 = null;
            if (r27 === r2) { block = 5046; continue; }
            r29 = r20.jsxs;
            r28 = r20.Fragment;
            r39 = r20.jsx;
            r42 = r13[9];
            r31 = r42.default;
            r30 = {style: null, selectable: true, children: null};
            r41 = r35.fileDetails;
            r40 = [];
            r40[0] = r41;
            r41 = {color: null};
            r43 = r15.textMuted;
            r41.color = r43;
            r40[1] = r41;
            r30.style = r40;
            r40 = r27.path;
            r30.children = r40;
            r31 = Reflect.apply(r39, r0, [r31, r30]);
            r30 = [];
            r30[0] = r31;
            r39 = r27.kind;
            r31 = null;
            if (!(r39 === r34)) { block = 4152; continue; }
            r41 = r20.jsx;
            r40 = r42.default;
            r39 = {style: null, children: null};
            r44 = r35.fileDetails;
            r43 = [];
            r43[0] = r44;
            r44 = {color: null};
            r46 = r15.textMuted;
            r44.color = r46;
            r43[1] = r44;
            r39.style = r43;
            r44 = r27.size;
            r43 = r22;
            if (r44 === r0) { block = 4046; continue; }
            r46 = r27.size;
            r44 = r46.toLocaleString;
            r48 = Reflect.apply(r44, r46, []);
            r44 = globalThis;
            r44 = H.globalValue("HermesInternal");
            r46 = r44.concat;
            r44 = " B";
            r43 = Reflect.apply(r46, r22, [r48, r44]);
          case 4046:
            r46 = [];
            r46[0] = r43;
            r44 = r27.modified;
            r43 = r22;
            if (r44 === r0) { block = 4106; continue; }
            r44 = globalThis;
            r49 = H.globalValue("Date");
            r68 = r27.modified;
            r48 = void 0;
            r69 = r48;
            r44 = Reflect.construct(r49, [r68]);
            r48 = H.isObject(r44) ? r44 : r48;
            r44 = r48.toLocaleString;
            r43 = Reflect.apply(r44, r48, []);
          case 4106:
            r46[1] = r43;
            r44 = r46.filter;
            r43 = globalThis;
            r43 = H.globalValue("Boolean");
            r46 = Reflect.apply(r44, r46, [r43]);
            r44 = r46.join;
            r43 = " · ";
            r43 = Reflect.apply(r44, r46, [r43]);
            r39.children = r43;
            r31 = Reflect.apply(r41, r0, [r40, r39]);
          case 4152:
            r30[1] = r31;
            r31 = null;
            if (!r36) { block = 4258; continue; }
            r40 = r20.jsx;
            r36 = r13[5];
            r39 = r36.default;
            r36 = {style: null, accessibilityRole: "button", onPress: null, children: null};
            r41 = make28545(r5);
            r36.style = r41;
            r41 = make28546(r5);
            r36.onPress = r41;
            r44 = r20.jsx;
            r43 = r42.default;
            r41 = {style: null, children: null};
            r46 = r45.itemText;
            r41.style = r46;
            r46 = "misc.files.reference";
            r46 = Reflect.apply(r37, r0, [r46]);
            r41.children = r46;
            r41 = Reflect.apply(r44, r0, [r43, r41]);
            r36.children = r41;
            r31 = Reflect.apply(r40, r0, [r39, r36]);
          case 4258:
            r30[2] = r31;
            r31 = null;
            if (!r47) { block = 4383; continue; }
            r40 = r20.jsx;
            r36 = r13[5];
            r39 = r36.default;
            r36 = {style: null, accessibilityRole: "button", onPress: null, children: null};
            r41 = make28547(r5);
            r36.style = r41;
            r41 = make28548(r5);
            r36.onPress = r41;
            r44 = r20.jsx;
            r43 = r42.default;
            r41 = {style: null, children: null};
            r46 = r45.itemText;
            r41.style = r46;
            r46 = "code";
            if (r47 === r46) { block = 4354; continue; }
            r46 = "misc.files.openInBrowser";
            r46 = Reflect.apply(r37, r0, [r46]);
            block = 4363; continue;
          case 4354:
            r47 = "misc.files.openAsCode";
            r46 = Reflect.apply(r37, r0, [r47]);
          case 4363:
            r41.children = r46;
            r41 = Reflect.apply(r44, r0, [r43, r41]);
            r36.children = r41;
            r31 = Reflect.apply(r40, r0, [r39, r36]);
          case 4383:
            r30[3] = r31;
            r36 = r27.kind;
            r31 = null;
            if (!(r36 === r34)) { block = 4522; continue; }
            r36 = r8[28];
            r36 = Reflect.apply(r9, r0, [r36]);
            r36 = r36.canSaveLocalFiles;
            r36 = Reflect.apply(r36, r0, []);
            r31 = null;
            if (!r36) { block = 4522; continue; }
            r40 = r20.jsx;
            r36 = r13[5];
            r39 = r36.default;
            r36 = {style: null, accessibilityRole: "button", onPress: null, children: null};
            r41 = make28549(r5);
            r36.style = r41;
            r41 = make28550(r5);
            r36.onPress = r41;
            r44 = r20.jsx;
            r43 = r42.default;
            r41 = {style: null, children: null};
            r46 = r45.itemText;
            r41.style = r46;
            r46 = "misc.files.saveToPhone";
            r46 = Reflect.apply(r37, r0, [r46]);
            r41.children = r46;
            r41 = Reflect.apply(r44, r0, [r43, r41]);
            r36.children = r41;
            r31 = Reflect.apply(r40, r0, [r39, r36]);
          case 4522:
            r30[4] = r31;
            r36 = r27.kind;
            r31 = null;
            if (!(r36 === r34)) { block = 4661; continue; }
            r36 = r8[26];
            r36 = Reflect.apply(r9, r0, [r36]);
            r36 = r36.canSharePanelFile;
            r36 = Reflect.apply(r36, r0, []);
            r31 = null;
            if (!r36) { block = 4661; continue; }
            r40 = r20.jsx;
            r36 = r13[5];
            r39 = r36.default;
            r36 = {style: null, accessibilityRole: "button", onPress: null, children: null};
            r41 = make28551(r5);
            r36.style = r41;
            r41 = make28552(r5);
            r36.onPress = r41;
            r44 = r20.jsx;
            r43 = r42.default;
            r41 = {style: null, children: null};
            r46 = r45.itemText;
            r41.style = r46;
            r46 = "misc.files.downloadAndShare";
            r46 = Reflect.apply(r37, r0, [r46]);
            r41.children = r46;
            r41 = Reflect.apply(r44, r0, [r43, r41]);
            r36.children = r41;
            r31 = Reflect.apply(r40, r0, [r39, r36]);
          case 4661:
            r30[5] = r31;
            r40 = r20.jsx;
            r39 = r13[5];
            r36 = r39.default;
            r31 = {style: null, accessibilityRole: "button", onPress: null, children: null};
            r41 = make28553(r5);
            r31.style = r41;
            r41 = make28554(r5);
            r31.onPress = r41;
            r44 = r20.jsx;
            r43 = r42.default;
            r41 = {style: null, children: null};
            r46 = r45.itemText;
            r41.style = r46;
            r46 = "misc.files.copyPath";
            r46 = Reflect.apply(r37, r0, [r46]);
            r41.children = r46;
            r41 = Reflect.apply(r44, r0, [r43, r41]);
            r31.children = r41;
            r31 = Reflect.apply(r40, r0, [r36, r31]);
            r30[6] = r31;
            r27 = r27.kind;
            r31 = null;
            if (!(r27 === r34)) { block = 5026; continue; }
            r1 = r33 == r2;
            r27 = void 0;
            if (r1) { block = 4794; continue; }
            r27 = r33.api;
          case 4794:
            r31 = null;
            if (!r27) { block = 5026; continue; }
            r34 = r20.jsxs;
            r33 = r20.Fragment;
            r27 = {children: null};
            r41 = r20.jsx;
            r40 = r39.default;
            r36 = {style: null, accessibilityRole: "button", onPress: null, children: null};
            r43 = make28555(r5);
            r36.style = r43;
            r43 = make28556(r5);
            r36.onPress = r43;
            r46 = r20.jsx;
            r44 = r42.default;
            r43 = {style: null, children: null};
            r47 = r45.itemText;
            r43.style = r47;
            r47 = "misc.files.rename";
            r47 = Reflect.apply(r37, r0, [r47]);
            r43.children = r47;
            r43 = Reflect.apply(r46, r0, [r44, r43]);
            r36.children = r43;
            r40 = Reflect.apply(r41, r0, [r40, r36]);
            r36 = [];
            r36[0] = r40;
            r41 = r20.jsx;
            r40 = r39.default;
            r39 = {style: null, accessibilityRole: "button", onPress: null, children: null};
            r43 = make28557(r5);
            r39.style = r43;
            r43 = make28558(r5);
            r39.onPress = r43;
            r44 = r20.jsx;
            r43 = r42.default;
            r42 = {style: null, children: null};
            r45 = r45.itemText;
            r42.style = r45;
            r45 = "misc.files.delete";
            r45 = Reflect.apply(r37, r0, [r45]);
            r42.children = r45;
            r42 = Reflect.apply(r44, r0, [r43, r42]);
            r39.children = r42;
            r39 = Reflect.apply(r41, r0, [r40, r39]);
            r36[1] = r39;
            r27.children = r36;
            r31 = Reflect.apply(r34, r0, [r33, r27]);
          case 5026:
            r27 = {children: null};
            r30[7] = r31;
            r27.children = r30;
            r26 = Reflect.apply(r29, r0, [r28, r27]);
          case 5046:
            r19.children = r26;
            r19 = Reflect.apply(r23, r0, [r21, r19]);
            r17[2] = r19;
            r23 = r20.jsx;
            r19 = r8[13];
            r19 = Reflect.apply(r9, r0, [r19]);
            r21 = r19.BottomMenuModal;
            r19 = {visible: null, title: null, onCancel: null, children: null};
            r1 = r38 !== r2;
            r19.visible = r1;
            r1 = r38 == r2;
            r26 = void 0;
            if (r1) { block = 5112; continue; }
            r26 = r38.mode;
          case 5112:
            r36 = "rename";
            if (r26 === r36) { block = 5131; continue; }
            r26 = "misc.files.newFolder";
            r26 = Reflect.apply(r37, r0, [r26]);
            block = 5140; continue;
          case 5131:
            r27 = "misc.files.rename";
            r26 = Reflect.apply(r37, r0, [r27]);
          case 5140:
            r19.title = r26;
            r26 = make28559(r5);
            r19.onCancel = r26;
            r27 = r20.jsxs;
            r26 = r25.View;
            r25 = {style: null, children: null};
            r28 = r35.folderForm;
            r25.style = r28;
            r30 = r20.jsx;
            r28 = r13[6];
            r29 = r28.default;
            r28 = {style: null, value: null, onChangeText: null, placeholder: null, placeholderTextColor: null, autoFocus: true, autoCapitalize: "none", autoCorrect: false, returnKeyType: "done", onSubmitEditing: null};
            r33 = r35.folderInput;
            r31 = [];
            r31[0] = r33;
            r33 = {color: null, borderColor: null};
            r34 = r15.text;
            r33.color = r34;
            r34 = r15.border;
            r33.borderColor = r34;
            r31[1] = r33;
            r28.style = r31;
            r1 = r38 == r2;
            r31 = void 0;
            if (r1) { block = 5263; continue; }
            r31 = r38.value;
          case 5263:
            if (!(r31 == r2)) { block = 5270; continue; }
            r31 = r22;
          case 5270:
            r28.value = r31;
            r31 = make28560(r5);
            r28.onChangeText = r31;
            r1 = r38 == r2;
            r31 = void 0;
            if (r1) { block = 5297; continue; }
            r31 = r38.mode;
          case 5297:
            if (r31 === r36) { block = 5312; continue; }
            r31 = "misc.files.folderName";
            r31 = Reflect.apply(r37, r0, [r31]);
            block = 5321; continue;
          case 5312:
            r33 = "misc.files.newName";
            r31 = Reflect.apply(r37, r0, [r33]);
          case 5321:
            r28.placeholder = r31;
            r31 = r15.textMuted;
            r28.placeholderTextColor = r31;
            r31 = make28561(r5);
            r28.onSubmitEditing = r31;
            r29 = Reflect.apply(r30, r0, [r29, r28]);
            r28 = [];
            r28[0] = r29;
            r31 = r20.jsx;
            r29 = r13[5];
            r30 = r29.default;
            r29 = {style: null, accessibilityRole: "button", disabled: null, onPress: null, children: null};
            r33 = make28562(r5);
            r29.style = r33;
            if (r32) { block = 5427; continue; }
            r1 = r38 == r2;
            r34 = void 0;
            if (r1) { block = 5407; continue; }
            r34 = r38.value;
          case 5407:
            if (!(r34 == r2)) { block = 5414; continue; }
            r34 = r22;
          case 5414:
            r33 = r34.trim;
            r33 = Reflect.apply(r33, r34, []);
            r32 = r33 === r22;
          case 5427:
            r29.disabled = r32;
            r32 = make28563(r5);
            r29.onPress = r32;
            r34 = r20.jsx;
            r32 = r13[9];
            r33 = r32.default;
            r32 = {style: null, children: null};
            r39 = r35.folderButtonText;
            r35 = [];
            r35[0] = r39;
            r39 = {color: null};
            r40 = r15.white;
            r39.color = r40;
            r35[1] = r39;
            r32.style = r35;
            r1 = r38 == r2;
            r35 = void 0;
            if (r1) { block = 5512; continue; }
            r35 = r38.mode;
          case 5512:
            if (r35 === r36) { block = 5527; continue; }
            r35 = "misc.files.createFolder";
            r35 = Reflect.apply(r37, r0, [r35]);
            block = 5536; continue;
          case 5527:
            r36 = "misc.files.rename";
            r35 = Reflect.apply(r37, r0, [r36]);
          case 5536:
            r32.children = r35;
            r32 = Reflect.apply(r34, r0, [r33, r32]);
            r29.children = r32;
            r29 = Reflect.apply(r31, r0, [r30, r29]);
            r28[1] = r29;
            r25.children = r28;
            r25 = Reflect.apply(r27, r0, [r26, r25]);
            r19.children = r25;
            r19 = Reflect.apply(r23, r0, [r21, r19]);
            r17[3] = r19;
            r19 = null;
            if (!r24) { block = 5646; continue; }
            r23 = r20.jsx;
            r20 = r13[8];
            r21 = r20.default;
            r20 = {visible: true, uri: null, accessibilityLabel: null, requestId: 0, onClose: null};
            r25 = r24.uri;
            r20.uri = r25;
            r24 = r24.title;
            r20.accessibilityLabel = r24;
            r24 = make28564(r5);
            r20.onClose = r24;
            r19 = Reflect.apply(r23, r0, [r21, r20]);
          case 5646:
            r17[4] = r19;
            r7.children = r17;
            r7 = Reflect.apply(r14, r0, [r10, r7]);
            return r7;
          case 5662:
            r10 = r6.extensionPage;
            r5[39] = r10;
            r6 = r10.deviceId;
            if (!r6) { block = 5739; continue; }
            r1 = r11 == r2;
            r6 = void 0;
            if (r1) { block = 5704; continue; }
            r7 = r11.some;
            r5 = make28532(r5);
            r6 = Reflect.apply(r7, r11, [r5]);
          case 5704:
            r5 = null;
            if (!r6) { block = 5736; continue; }
            r1 = r16 == r2;
            r6 = void 0;
            if (r1) { block = 5733; continue; }
            r14 = r16.get;
            r7 = r10.deviceId;
            r6 = Reflect.apply(r14, r16, [r7]);
          case 5733:
            r5 = r6;
          case 5736:
            r18 = r5;
          case 5739:
            r14 = r13[10];
            r7 = r14.jsx;
            r5 = r13[4];
            r6 = r5.View;
            r5 = {style: null, children: null};
            r16 = r13[11];
            r17 = r16.root;
            r16 = [];
            r16[0] = r17;
            r17 = {backgroundColor: null};
            r19 = r15.sidebarBackground;
            r17.backgroundColor = r19;
            r16[1] = r17;
            r5.style = r16;
            r17 = r14.jsx;
            r14 = r8[32];
            r14 = Reflect.apply(r9, r0, [r14]);
            r16 = r14.ExtensionScreen;
            r14 = {target: null, api: null, active: true, alive: true, pressFeedback: true, onBack: null, onGoInstall: null};
            r14.target = r10;
            if (!(r18 == r2)) { block = 5845; continue; }
            r18 = null;
          case 5845:
            r14.api = r18;
            r18 = r8[16];
            r18 = Reflect.apply(r9, r0, [r18]);
            r18 = r18.closeRightPanelEntry;
            r14.onBack = r18;
            r18 = make28533(r13);
            r14.onGoInstall = r18;
            r21 = r10.slug;
            r20 = r10.versionName;
            r19 = r10.deviceId;
            if (!(r19 == r2)) { block = 5901; continue; }
            r19 = "current";
          case 5901:
            r10 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r18 = r10.concat;
            r10 = ":";
            r69 = r22;
            r68 = r21;
            r67 = r10;
            r66 = r20;
            r65 = r10;
            r64 = r19;
            r10 = Reflect.apply(r18, r69, [r68, r67, r66, r65, r64]);
            r10 = Reflect.apply(r17, r0, [r16, r14, r10]);
            r5.children = r10;
            r5 = Reflect.apply(r7, r0, [r6, r5]);
            return r5;
          case 5959:
            r10 = r13[10];
            r7 = r10.jsx;
            r5 = r13[4];
            r6 = r5.View;
            r5 = {style: null, children: null};
            r13 = r13[11];
            r14 = r13.root;
            r13 = [];
            r13[0] = r14;
            r14 = {backgroundColor: null};
            r15 = r15.sidebarBackground;
            r14.backgroundColor = r15;
            r13[1] = r14;
            r5.style = r13;
            r10 = r10.jsx;
            r8 = r8[31];
            r8 = Reflect.apply(r9, r0, [r8]);
            r9 = r8.RightRail;
            r8 = {onNavigate: null, devices: null};
            r8.onNavigate = r12;
            r8.devices = r11;
            r8 = Reflect.apply(r10, r0, [r9, r8]);
            r5.children = r8;
            r5 = Reflect.apply(r7, r0, [r6, r5]);
            return r5;
        }
      }
    }, env);
  }

  // F17998
  function make17998(env) {
    return H.capture(function fn17998(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r4 = arg2;
      r2 = r5.onNavigate;
      r1 = r4.onNavigate;
      r1 = r2 === r1;
      if (r1) {
        r3 = r5.devices;
        r2 = r4.devices;
        r1 = r3 === r2;
      }
      if (r1) {
        r3 = r5.deviceApis;
        r2 = r4.deviceApis;
        r1 = r3 === r2;
      }
      if (r1) {
        r3 = r5.api;
        r2 = r4.api;
        r1 = r3 === r2;
      }
      if (r1) {
        r3 = r5.activeChat;
        r2 = r4.activeChat;
        r2 = r3 === r2;
        if (!(r2)) {
          r3 = r5.activeChat;
          r0 = !r3;
          r3 = !r0;
          if (r3) {
            r6 = r4.activeChat;
            r0 = !r6;
            r3 = !r0;
          }
          if (r3) {
            r6 = env;
            r7 = r6[0];
            r6 = r6[1];
            r6 = r6[37];
            r0 = void 0;
            r6 = Reflect.apply(r7, r0, [r6]);
            r6 = r6.sameFields;
            r5 = r5.activeChat;
            r4 = r4.activeChat;
            r3 = Reflect.apply(r6, r0, [r5, r4]);
          }
          r2 = r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F28520
  function make28520(env) {
    return H.capture(function fn28520() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[13];
      const value4 = value(value3);
      const get_menuStyles = value4.menuStyles;
      const value5 = env[1];
      return get_menuStyles(value5);
    }, env);
  }

  // F28521
  function make28521(env) {
    return H.capture(function fn28521() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[20];
      const value4 = value(value3);
      const get_directoryComposerKey = value4.directoryComposerKey;
      const value5 = env[11];
      return get_directoryComposerKey(value5);
    }, env);
  }

  // F28522
  function make28522(env) {
    return H.capture(function fn28522() {
      return "";
    }, env);
  }

  // F28523
  function make28523(env) {
    return H.capture(function fn28523(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r2 = env.p;
      r5 = H.scope(r2);
      r9 = arg1;
      r5[0] = r9;
      r7 = r4[12];
      r0 = void 0;
      if (!(r7)) {
        return r0;
      }
      r3 = r2[0];
      r2 = r2[1];
      r6 = r2[20];
      r6 = Reflect.apply(r3, r0, [r6]);
      r6 = r6.directoryReferenceText;
      r6 = Reflect.apply(r6, r0, [r9]);
      if (!(r6)) {
        r6 = r2[21];
        r6 = Reflect.apply(r3, r0, [r6]);
        r8 = r6.showToast;
        r6 = {text: null, tone: "warn"};
        r11 = r4[3];
        r10 = "misc.files.referenceInvalid";
        r10 = Reflect.apply(r11, r0, [r10]);
        r6.text = r10;
        r6 = Reflect.apply(r8, r0, [r6]);
        return r0;
      }
      r6 = r2[18];
      r6 = Reflect.apply(r3, r0, [r6]);
      r6 = r6.updateDraft;
      r5 = make34844(r5);
      r5 = Reflect.apply(r6, r0, [r7, r5]);
      r5 = r4[22];
      r1 = null;
      r5 = Reflect.apply(r5, r0, [r1]);
      r5 = r4[0];
      if (!(r5 == r1)) {
        r5 = Reflect.apply(r5, r0, []);
      }
      r5 = r2[18];
      r5 = Reflect.apply(r3, r0, [r5]);
      r5 = r5.draftTextOf;
      r5 = Reflect.apply(r5, r0, [r7]);
      r8 = r5.length;
      r5 = r2[22];
      r5 = Reflect.apply(r3, r0, [r5]);
      r6 = r5.requestComposerFocus;
      r5 = {start: null, end: null};
      r5.start = r8;
      r5.end = r8;
      r5 = Reflect.apply(r6, r0, [r7, r5]);
      r2 = r2[21];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.showToast;
      r2 = {text: null};
      r6 = r4[3];
      r5 = {count: null};
      r4 = globalThis;
      r8 = H.globalValue("Set");
      r7 = r9.map;
      r4 = make34845(r0);
      r13 = Reflect.apply(r7, r9, [r4]);
      r7 = void 0;
      r14 = r7;
      r4 = Reflect.construct(r8, [r13]);
      r4 = H.isObject(r4) ? r4 : r7;
      r4 = r4.size;
      r5.count = r4;
      r4 = "misc.files.referenced";
      r4 = Reflect.apply(r6, r0, [r4, r5]);
      r2.text = r4;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F28524
  function make28524(env) {
    return H.capture(function fn28524() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[6];
      r2 = "files";
      if (!(!(r3 === r2))) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[16];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.syncRightPanelTarget;
        r1 = r1[10];
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28525
  function make28525(env) {
    return H.capture(function fn28525() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[23];
      const value4 = value(value3);
      const get_registerEdgeRailEntry = value4.registerEdgeRailEntry;
      const value5 = {labelKey: "misc.rail.directory", restore: null, minimize: null};
      value5.restore = make34846(env);
      value5.minimize = make34847(env);
      return get_registerEdgeRailEntry("files", value5);
    }, env);
  }

  // F28526
  function make28526(env) {
    return H.capture(function fn28526() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[6];
      r2 = "files";
      if (!(r1 === r2)) {
        r1 = env.p;
        r3 = r1[0];
        r1 = r1[1];
        r1 = r1[24];
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r1]);
        r1 = r1.restoreFromStack;
        r1 = Reflect.apply(r1, r0, [r2]);
      } else {
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[24];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r2 = r1.minimizeToStack;
        r1 = {key: "files", labelKey: "misc.rail.directory"};
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28527
  function make28527(env) {
    return H.capture(function fn28527() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r3 = r6[9];
            r0 = null;
            r2 = r3 == r0;
            r1 = void 0;
            r5 = void 0;
            if (r2) { block = 25; continue; }
            r5 = r3.api;
          case 25:
            r3 = H.scope(env);
            r3[0] = r5;
            r7 = r6[16];
            r2 = r7 == r0;
            r4 = void 0;
            if (r2) { block = 50; continue; }
            r4 = r7.path;
          case 50:
            if (!(r4 == r0)) { block = 58; continue; }
            r4 = r6[14];
          case 58:
            if (!(r4 == r0)) { block = 66; continue; }
            r4 = "";
          case 66:
            r3[1] = r4;
            r0 = r6[15];
            if (!r0) { block = 83; continue; }
            if (!r5) { block = 83; continue; }
            if (r4) { block = 85; continue; }
          case 83:
            return r1;
          case 85:
            r0 = false;
            r3[2] = r0;
            r4 = env.p;
            r4 = r4[2];
            r5 = r4.default;
            r4 = make34848(r3);
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = Reflect.apply(r4, r1, []);
            r3 = make34849(r3);
            return r3;
        }
      }
    }, env);
  }

  // F28528
  function make28528(env) {
    return H.capture(function fn28528() {
      var r0, r1, r2, r3, r4;
      r2 = env;
      r3 = r2[9];
      r0 = null;
      r1 = r3 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.api;
      }
      if (!(r2)) {
        return r0;
      }
      r2 = {api: null, sessionId: null, deviceId: null};
      r4 = r3.api;
      r2.api = r4;
      r4 = r3.sessionId;
      r2.sessionId = r4;
      r3 = r3.deviceId;
      r2.deviceId = r3;
      return r2;
    }, env);
  }

  // F28529
  function make28529(env) {
    return H.capture(function fn28529() {
      const scope = H.scope(env);
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make34854(scope));
    }, env);
  }

  // F28530
  function make28530(env) {
    return H.capture(function fn28530() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make34855(scope));
    }, env);
  }

  // F28531
  function make28531(env) {
    return H.capture(function fn28531() {
      const scope = H.scope(env);
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make34858(scope));
    }, env);
  }

  // F28532
  function make28532(env) {
    return H.capture(function fn28532(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[39];
      const get_deviceId2 = value.deviceId;
      return get_deviceId === get_deviceId2;
    }, env);
  }

  // F28533 · onGoInstall
  function make28533(env) {
    return H.capture(function onGoInstall() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[16];
      const value4 = value(value3);
      const get_closeRightPanelEntry = value4.closeRightPanelEntry;
      get_closeRightPanelEntry();
      const value5 = value2[33];
      const value6 = value(value5);
      const get_openSettingsExtensions = value6.openSettingsExtensions;
      get_openSettingsExtensions();
      return void 0;
    }, env);
  }

  // F28534 · goBack
  function make28534(env) {
    return H.capture(function goBack() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[8];
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[16];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      if (!(r2)) {
        r2 = r1.closeRightPanelEntry;
        r2 = Reflect.apply(r2, r0, []);
        return r0;
      }
      r1 = r1.clearFilesDevice;
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F28535 · onPress
  function make28535(env) {
    return H.capture(function onPress() {
      const value = env[18];
      return value("");
    }, env);
  }

  // F28536 · onNavigate
  function make28536(env) {
    return H.capture(function onNavigate(arg1) {
      const value = env[18];
      value("");
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[16];
      const value5 = value2(value4);
      const get_setRightPanelPath = value5.setRightPanelPath;
      get_setRightPanelPath(arg1);
      return void 0;
    }, env);
  }

  // F28537 · onToggleHidden
  function make28537(env) {
    return H.capture(function onToggleHidden() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[16];
      const value4 = value(value3);
      const get_setRightPanelShowHidden = value4.setRightPanelShowHidden;
      const value5 = env[5];
      const get_filesShowHidden = value5.filesShowHidden;
      const value6 = !get_filesShowHidden;
      return get_setRightPanelShowHidden(value6);
    }, env);
  }

  // F28538
  function make28538(env) {
    return H.capture(function fn28538() {
      const value = env[24];
      const value2 = {mode: "folder", value: ""};
      return value(value2);
    }, env);
  }

  // F28539
  function make28539(env) {
    return H.capture(function fn28539() {
      const value = env[35];
      value();
      return void 0;
    }, env);
  }

  // F28540
  function make28540(env) {
    return H.capture(function fn28540() {
      const value = env[38];
      value();
      return void 0;
    }, env);
  }

  // F28541
  function make28541(env) {
    return H.capture(function fn28541() {
      const value = env[31];
      value.current = true;
      return void 0;
    }, env);
  }

  // F28542 · onOpenFile
  function make28542(env) {
    return H.capture(function onOpenFile(arg1) {
      const value = env[33];
      value(arg1);
      return void 0;
    }, env);
  }

  // F28543
  function make28543(env) {
    return H.capture(function fn28543() {
      const value = env[18];
      value("");
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[16];
      const value5 = value2(value4);
      const get_setRightPanelPath = value5.setRightPanelPath;
      const value6 = env[7];
      get_setRightPanelPath(value6);
      return void 0;
    }, env);
  }

  // F28544 · onCancel
  function make28544(env) {
    return H.capture(function onCancel() {
      const value = env[22];
      return value(null);
    }, env);
  }

  // F28545 · style
  function make28545(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r3 = env;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = r3[2];
      r2 = r0.item;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F28546 · onPress
  function make28546(env) {
    return H.capture(function onPress() {
      const value = env[13];
      const value2 = env[21];
      const value3 = [];
      value3[0] = value2;
      return value(value3);
    }, env);
  }

  // F28547 · style
  function make28547(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r3 = env;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = r3[2];
      r2 = r0.item;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F28548 · onPress
  function make28548(env) {
    return H.capture(function onPress() {
      const value = env[34];
      const value2 = env[21];
      const value3 = env[40];
      value(value2, value3);
      return void 0;
    }, env);
  }

  // F28549 · style
  function make28549(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r3 = env;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = r3[2];
      r2 = r0.item;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F28550 · onPress
  function make28550(env) {
    return H.capture(function onPress() {
      const value = env[34];
      const value2 = env[21];
      value(value2, "save");
      return void 0;
    }, env);
  }

  // F28551 · style
  function make28551(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r3 = env;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = r3[2];
      r2 = r0.item;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F28552 · onPress
  function make28552(env) {
    return H.capture(function onPress() {
      const value = env[34];
      const value2 = env[21];
      value(value2, "share");
      return void 0;
    }, env);
  }

  // F28553 · style
  function make28553(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r3 = env;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = r3[2];
      r2 = r0.item;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F28554 · onPress
  function make28554(env) {
    return H.capture(function onPress() {
      const value = env[34];
      const value2 = env[21];
      value(value2, "copy");
      return void 0;
    }, env);
  }

  // F28555 · style
  function make28555(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r3 = env;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = r3[2];
      r2 = r0.item;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F28556 · onPress
  function make28556(env) {
    return H.capture(function onPress() {
      const value = env[22];
      value(null);
      const value2 = env[24];
      const value3 = {mode: "rename", entry: null, value: null};
      const value4 = env[21];
      value3.entry = value4;
      const get_name = value4.name;
      value3.value = get_name;
      value2(value3);
      return void 0;
    }, env);
  }

  // F28557 · style
  function make28557(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r3 = env;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = r3[2];
      r2 = r0.item;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r2 = {backgroundColor: null};
        r3 = r3[1];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F28558 · onPress
  function make28558(env) {
    return H.capture(function onPress() {
      const value = env[37];
      const value2 = env[21];
      value(value2);
      return void 0;
    }, env);
  }

  // F28559 · onCancel
  function make28559(env) {
    return H.capture(function onCancel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r4 = r3[25];
      r0 = void 0;
      r2 = void 0;
      if (!(r4)) {
        r3 = r3[24];
        r1 = null;
        r2 = Reflect.apply(r3, r0, [r1]);
      }
      return r2;
    }, env);
  }

  // F28560 · onChangeText
  function make28560(env) {
    return H.capture(function onChangeText(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[24];
      const value2 = make34859(scope);
      return value(value2);
    }, env);
  }

  // F28561 · onSubmitEditing
  function make28561(env) {
    return H.capture(function onSubmitEditing() {
      const value = env[36];
      value();
      return void 0;
    }, env);
  }

  // F28562 · style
  function make28562(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r6 = env;
      r2 = arg1;
      r3 = r2.pressed;
      r2 = env.p;
      r5 = r2[11];
      r4 = r5.folderButton;
      r2 = [];
      r2[0] = r4;
      r4 = {backgroundColor: null};
      r7 = r6[1];
      r7 = r7.primary;
      r4.backgroundColor = r7;
      r2[1] = r4;
      r4 = r6[25];
      if (!(r4)) {
        r6 = r6[23];
        r0 = null;
        r1 = r6 == r0;
        r7 = void 0;
        if (!(r1)) {
          r7 = r6.value;
        }
        if (!(!(r7 == r0))) {
          r7 = "";
        }
        r6 = r7.trim;
        r7 = Reflect.apply(r6, r7, []);
        r6 = "";
        r4 = r7 === r6;
      }
      if (r4) {
        r4 = r5.folderButtonOff;
      }
      r2[2] = r4;
      if (r3) {
        r3 = {opacity: 0.8};
      }
      r2[3] = r3;
      return r2;
    }, env);
  }

  // F28563 · onPress
  function make28563(env) {
    return H.capture(function onPress() {
      const value = env[36];
      value();
      return void 0;
    }, env);
  }

  // F28564 · onClose
  function make28564(env) {
    return H.capture(function onClose() {
      const value = env[27];
      return value(null);
    }, env);
  }

  // F34844
  function make34844(env) {
    return H.capture(function fn34844(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[20];
      const value4 = value(value3);
      const get_appendDirectoryReferences = value4.appendDirectoryReferences;
      const value5 = env[0];
      return get_appendDirectoryReferences(arg1, value5);
    }, env);
  }

  // F34845
  function make34845(env) {
    return H.capture(function fn34845(arg1) {
      return arg1.path;
    }, env);
  }

  // F34846 · restore
  function make34846(env) {
    return H.capture(function restore() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[16];
      const value4 = value(value3);
      const get_openRightPanelEntry = value4.openRightPanelEntry;
      return get_openRightPanelEntry("files");
    }, env);
  }

  // F34847 · minimize
  function make34847(env) {
    return H.capture(function minimize() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[16];
      const value4 = value(value3);
      const get_closeRightPanelEntry = value4.closeRightPanelEntry;
      return get_closeRightPanelEntry();
    }, env);
  }

  // F34848
  function make34848(env) {
    return H.capture(function fn34848() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make37757(scope));
    }, env);
  }

  // F34849
  function make34849(env) {
    return H.capture(function fn34849() {
      env[2] = true;
      return void 0;
    }, env);
  }

  // F34850
  function make34850(env) {
    return H.capture(function fn34850(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37758(scope));
    }, env);
  }

  // F34851
  function make34851(env) {
    return H.capture(function fn34851(arg1) {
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

  // F34852
  function make34852(env) {
    return H.capture(function fn34852(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37759(scope));
    }, env);
  }

  // F34853
  function make34853(env) {
    return H.capture(function fn34853(arg1, arg2) {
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

  // F34854 · ?anon_0_
  function make34854(env) {
    return H.capture(function fn34854() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 505; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = void 0;
              r10 = "";
              r9 = null;
              r8 = env.p;
              if (r6 === r7) { block = 471; continue; }
            case 55:
              handler = 443;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[5];
              if (r12 === r6) { block = 195; continue; }
              if (r5 === r6) { block = 148; continue; }
              if (r3 === r5) { block = 139; continue; }
              if (r3 === r4) { block = 116; continue; }
              r6 = r1[2];
              r13 = r1[3];
              r6[1] = r0;
              r13 = r13[30];
              r6 = r6[1];
              r6 = Reflect.apply(r13, r11, [r6]);
              r1[4] = r12;
              block = 176; continue;
            case 116:
              handler = 443;
              r1[4] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 139:
              handler = 443;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 148:
              handler = 443;
              r6 = r1[2];
              r13 = r1[3];
              r1[4] = r12;
              r13 = r13[30];
              r6 = r6[0];
              r6 = !r6;
              r6 = Reflect.apply(r13, r11, [r6]);
            case 176:
              handler = 443;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 195:
              handler = 443;
              if (r3 === r5) { block = 434; continue; }
              if (r3 === r4) { block = 415; continue; }
              r1[3] = r8;
              r13 = H.scope(null);
              r1[2] = r13;
              r13[0] = r11;
              r13[1] = r11;
              r6 = r8[9];
              r15 = r6 == r9;
              r14 = void 0;
              if (r15) { block = 249; continue; }
              r14 = r6.api;
            case 249:
              handler = 443;
              if (r14) { block = 271; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 271:
              handler = 443;
              r15 = r8[16];
              r16 = r15 == r9;
              r14 = void 0;
              if (r16) { block = 289; continue; }
              r14 = r15.path;
            case 289:
              handler = 443;
              r1[1] = r14;
              if (!(r14 == r9)) { block = 305; continue; }
              r14 = r8[14];
              r1[1] = r14;
            case 305:
              handler = 443;
              r14 = r1[1];
              r1[0] = r14;
              if (!(r14 == r9)) { block = 321; continue; }
              r1[0] = r10;
            case 321:
              handler = 443;
              r15 = r1[0];
              if (r15) { block = 347; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 347:
              handler = 443;
              r14 = r8[29];
              r14 = !r14;
              r13[0] = r14;
              r13 = r8[30];
              r13 = Reflect.apply(r13, r11, [r14]);
              r1[4] = r5;
              r13 = r6.api;
              r6 = r13.setProjectWrites;
              r13 = Reflect.apply(r6, r13, [r15, r14]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 415:
              handler = 443;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 434:
              handler = 443;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 443:
              handler = -1;
              r6 = caught;
              r13 = r1[4];
              if (r12 === r13) { block = 462; continue; }
              r1[5] = r5;
              block = 55; continue;
            case 462:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 471:
              handler = -1;
              if (r3 === r5) { block = 503; continue; }
              if (r3 === r4) { block = 491; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 491:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 503:
              handler = -1;
              throw r0;
            case 505:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34855 · ?anon_0_
  function make34855(env) {
    return H.capture(function fn34855() {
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
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 870; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = 4;
              r15 = "";
              r14 = null;
              r13 = void 0;
              r12 = true;
              r11 = "folder";
              r10 = env.p;
              r9 = false;
              r8 = "misc.files.renamed";
              if (r18 === r7) { block = 836; continue; }
            case 72:
              handler = 788;
              r2 = r4;
              r1[7] = r4;
              r18 = r1[6];
              if (r17 === r18) { block = 468; continue; }
              if (r5 === r18) { block = 442; continue; }
              if (r4 === r18) { block = 301; continue; }
              if (r7 === r18) { block = 161; continue; }
              if (r3 === r5) { block = 152; continue; }
              if (!(r3 === r4)) { block = 226; continue; }
              r1[5] = r17;
              r18 = r1[3];
              r18 = r18[26];
              r18 = Reflect.apply(r18, r13, [r9]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 152:
              handler = 788;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 161:
              handler = 788;
              if (r3 === r5) { block = 292; continue; }
              if (r3 === r4) { block = 256; continue; }
              r20 = r1[3];
              r18 = r20.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[21];
              r18 = Reflect.apply(r19, r13, [r18]);
              r19 = r18.showToast;
              r18 = {text: null};
              r20 = r20[3];
              r20 = Reflect.apply(r20, r13, [r8]);
              r18.text = r20;
              r18 = Reflect.apply(r19, r13, [r18]);
            case 226:
              handler = 788;
              r18 = r1[3];
              r19 = r18[24];
              r19 = Reflect.apply(r19, r13, [r14]);
              r18 = r18[17];
              r18 = Reflect.apply(r18, r13, []);
              r1[5] = r5;
              block = 406; continue;
            case 256:
              handler = 788;
              r1[5] = r17;
              r18 = r1[3];
              r18 = r18[26];
              r18 = Reflect.apply(r18, r13, [r9]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 292:
              handler = 788;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 301:
              handler = 788;
              r21 = r1[2];
              r20 = r1[3];
              r18 = r1[4];
              r6 = r18;
              r1[5] = r5;
              r21[0] = r18;
              r22 = r20.p;
              r19 = r22[0];
              r18 = r22[1];
              r18 = r18[21];
              r18 = Reflect.apply(r19, r13, [r18]);
              r19 = r18.showToast;
              r18 = {text: null, tone: "warn"};
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[27];
              r22 = Reflect.apply(r23, r13, [r22]);
              r22 = r22.errMsg;
              r21 = r21[0];
              r20 = r20[3];
              r20 = Reflect.apply(r22, r13, [r21, r20]);
              r18.text = r20;
              r18 = Reflect.apply(r19, r13, [r18]);
            case 406:
              handler = 788;
              r1[5] = r17;
              r18 = r1[3];
              r18 = r18[26];
              r18 = Reflect.apply(r18, r13, [r9]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 442:
              handler = 788;
              r19 = r1[3];
              r18 = r1[4];
              r6 = r18;
              r1[5] = r17;
              r19 = r19[26];
              r19 = Reflect.apply(r19, r13, [r9]);
              throw r18;
            case 468:
              handler = 788;
              if (r3 === r5) { block = 779; continue; }
              if (r3 === r4) { block = 760; continue; }
              r1[3] = r10;
              r18 = H.scope(null);
              r1[2] = r18;
              r19 = r10[23];
              if (!r19) { block = 524; continue; }
              r18 = r10[9];
              r21 = r18 == r14;
              r20 = void 0;
              if (r21) { block = 521; continue; }
              r20 = r18.api;
            case 521:
              handler = 788;
              if (r20) { block = 543; continue; }
            case 524:
              handler = 788;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 543:
              handler = 788;
              r21 = r19.value;
              r20 = r21.trim;
              r21 = Reflect.apply(r20, r21, []);
              if (r21) { block = 579; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 579:
              handler = 788;
              r20 = r10[26];
              r20 = Reflect.apply(r20, r13, [r12]);
              r1[5] = r4;
              r20 = r19.mode;
              if (r20 === r11) { block = 662; continue; }
              r23 = r18.api;
              r22 = r23.renameFile;
              r19 = r19.entry;
              r20 = r19.path;
              r19 = r18.sessionId;
              r20 = Reflect.apply(r22, r23, [r20, r21, r19]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 662:
              handler = 788;
              r20 = r18.api;
              r19 = r20.createDirectory;
              r22 = r10[16];
              r23 = r22 == r14;
              r18 = void 0;
              if (r23) { block = 691; continue; }
              r18 = r22.path;
            case 691:
              handler = 788;
              r1[1] = r18;
              if (!(r18 == r14)) { block = 707; continue; }
              r18 = r10[14];
              r1[1] = r18;
            case 707:
              handler = 788;
              r18 = r1[1];
              r1[0] = r18;
              if (!(r18 == r14)) { block = 723; continue; }
              r1[0] = r15;
            case 723:
              handler = 788;
              r18 = r1[0];
              r19 = Reflect.apply(r19, r20, [r18, r21]);
              r1[6] = r16;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 760:
              handler = 788;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 779:
              handler = 788;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 788:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[4] = r18;
              r18 = r1[5];
              if (r17 === r18) { block = 827; continue; }
              if (r5 === r18) { block = 818; continue; }
              r1[6] = r4;
              block = 72; continue;
            case 818:
              handler = -1;
              r1[6] = r5;
              block = 72; continue;
            case 827:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 836:
              handler = -1;
              if (r3 === r5) { block = 868; continue; }
              if (r3 === r4) { block = 856; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 856:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 868:
              handler = -1;
              throw r0;
            case 870:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F34856
  function make34856(env) {
    return H.capture(function fn34856(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make37760(scope));
    }, env);
  }

  // F34857
  function make34857(env) {
    return H.capture(function fn34857(arg1) {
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

  // F34858 · ?anon_0_
  function make34858(env) {
    return H.capture(function fn34858() {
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
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1307; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r23 = r2;
              r7 = 3;
              r5 = 1;
              r22 = 4;
              r21 = 0;
              r20 = void 0;
              r19 = "";
              r18 = null;
              r17 = env.p;
              r16 = "misc.files.uploaded";
              r15 = false;
              r14 = "iterator.next() did not return an object";
              r13 = Symbol;
              r12 = "iterator is not an object";
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r23 === r7) { block = 1273; continue; }
            case 99:
              handler = 1225;
              r2 = r4;
              r1[11] = r4;
              r23 = r1[10];
              if (r21 === r23) { block = 971; continue; }
              if (r5 === r23) { block = 847; continue; }
              if (r4 === r23) { block = 400; continue; }
              if (r7 === r23) { block = 250; continue; }
              r30 = r1[5];
              r25 = r1[9];
              r6 = r25;
              r1[8] = r21;
              r29 = r8;
              r24 = H.method(r30, r29);
              if (r24 === r20) { block = 210; continue; }
              r23 = r1[5];
              r23 = Reflect.apply(r24, r23, [r25]);
              r30 = r23;
              r29 = r9;
              r24 = H.verify(r30, r29);
              r24 = r23.done;
              if (r24) { block = 201; continue; }
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r23;
            case 201:
              handler = 1225;
              r1[3] = r23;
              block = 600; continue;
            case 210:
              handler = 1225;
              r30 = r1[5];
              r29 = r10;
              r24 = H.method(r30, r29);
              if (r24 === r20) { block = 240; continue; }
              r23 = r1[5];
              r30 = Reflect.apply(r24, r23, []);
              r29 = r11;
              r23 = H.verify(r30, r29);
            case 240:
              handler = 1225;
              r30 = "yield* delegate must have a .throw() method";
              r23 = H.invalid(r30);
            case 250:
              handler = 1225;
              r1[8] = r4;
              if (r3 === r5) { block = 391; continue; }
              r1[2] = r0;
              if (r3 === r4) { block = 281; continue; }
              r1[8] = r21;
              r25 = r0;
              block = 552; continue;
            case 281:
              handler = 1225;
              r1[2] = r0;
              r1[8] = r21;
              r30 = r1[5];
              r29 = r10;
              r26 = H.method(r30, r29);
              if (r26 === r20) { block = 372; continue; }
              r24 = r1[5];
              r23 = r1[2];
              r23 = Reflect.apply(r26, r24, [r23]);
              r30 = r23;
              r29 = r11;
              r24 = H.verify(r30, r29);
              r24 = r23.done;
              if (r24) { block = 348; continue; }
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r23;
            case 348:
              handler = 1225;
              r24 = r23.value;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 372:
              handler = 1225;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 391:
              handler = 1225;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 400:
              handler = 1225;
              if (r3 === r5) { block = 838; continue; }
              if (r3 === r4) { block = 815; continue; }
              r23 = r1[6];
              r23[1] = r0;
              r1[8] = r21;
              r23 = r23[1];
              r23 = r23.length;
              if (r23 === r21) { block = 796; continue; }
              r23 = r1[6];
              r24 = r1[7];
              r24 = r24[31];
              r24.current = r15;
              r23[2] = r21;
              r24 = make37761(r23);
              r23[3] = r24;
              r23[5] = r21;
              r24 = r23[5];
              r23 = r23[1];
              r23 = r23.length;
              if (!(r24 < r23)) { block = 661; continue; }
            case 497:
              handler = 1225;
              r23 = r1[6];
              r23 = r23[3];
              r24 = Reflect.apply(r23, r20, []);
              r23 = r13.iterator;
              r23 = r24[r23];
              r23 = Reflect.apply(r23, r24, []);
              r1[5] = r23;
              r30 = r23;
              r29 = r12;
              r24 = H.verify(r30, r29);
              r23 = r23.next;
              r1[4] = r23;
              r1[2] = r20;
              r25 = void 0;
            case 552:
              handler = 1225;
              r24 = r1[4];
              r23 = r1[5];
              r23 = Reflect.apply(r24, r23, [r25]);
              r30 = r23;
              r29 = r14;
              r24 = H.verify(r30, r29);
              r1[3] = r23;
              r24 = r23.done;
              if (r24) { block = 600; continue; }
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              return r23;
            case 600:
              handler = 1225;
              r23 = r1[6];
              r24 = r1[3];
              r24 = r24.value;
              r23[4] = r24;
              r23 = r23[4];
              if (r23 === r21) { block = 661; continue; }
              r23 = r1[6];
              r24 = r23[5];
              r24 = r24 + r5;
              r23[5] = r24;
              r24 = r23[5];
              r23 = r23[1];
              r23 = r23.length;
              if (r24 < r23) { block = 497; continue; }
            case 661:
              handler = 1225;
              r23 = r1[6];
              r24 = r1[7];
              r25 = r24[28];
              r25 = Reflect.apply(r25, r20, [r18]);
              r24 = r24[31];
              r24.current = r15;
              r23 = r23[2];
              if (!(r23 > r21)) { block = 777; continue; }
              r28 = r1[6];
              r23 = r1[7];
              r24 = r23.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[21];
              r24 = Reflect.apply(r25, r20, [r24]);
              r25 = r24.showToast;
              r24 = {text: null};
              r27 = r23[3];
              r26 = {count: null};
              r28 = r28[2];
              r26.count = r28;
              r26 = Reflect.apply(r27, r20, [r16, r26]);
              r24.text = r26;
              r24 = Reflect.apply(r25, r20, [r24]);
              r23 = r23[17];
              r23 = Reflect.apply(r23, r20, []);
            case 777:
              handler = 1225;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 796:
              handler = 1225;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 815:
              handler = 1225;
              r1[8] = r21;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 838:
              handler = 1225;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 847:
              handler = 1225;
              r26 = r1[6];
              r25 = r1[7];
              r23 = r1[9];
              r6 = r23;
              r1[8] = r21;
              r26[6] = r23;
              r27 = r25.p;
              r24 = r27[0];
              r23 = r27[1];
              r23 = r23[21];
              r23 = Reflect.apply(r24, r20, [r23]);
              r24 = r23.showToast;
              r23 = {text: null, tone: "warn"};
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[27];
              r27 = Reflect.apply(r28, r20, [r27]);
              r27 = r27.errMsg;
              r26 = r26[6];
              r25 = r25[3];
              r25 = Reflect.apply(r27, r20, [r26, r25]);
              r23.text = r25;
              r23 = Reflect.apply(r24, r20, [r23]);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 971:
              handler = 1225;
              if (r3 === r5) { block = 1216; continue; }
              if (r3 === r4) { block = 1197; continue; }
              r1[7] = r17;
              r23 = H.scope(r17);
              r1[6] = r23;
              r23[0] = r20;
              r23[1] = r20;
              r23[2] = r20;
              r23[3] = r20;
              r23[4] = r20;
              r23[5] = r20;
              r25 = r17[16];
              r26 = r25 == r18;
              r24 = void 0;
              if (r26) { block = 1042; continue; }
              r24 = r25.path;
            case 1042:
              handler = 1225;
              r1[1] = r24;
              if (!(r24 == r18)) { block = 1058; continue; }
              r24 = r17[14];
              r1[1] = r24;
            case 1058:
              handler = 1225;
              r24 = r1[1];
              r1[0] = r24;
              if (!(r24 == r18)) { block = 1074; continue; }
              r1[0] = r19;
            case 1074:
              handler = 1225;
              r24 = r1[0];
              r23[0] = r24;
              r25 = r17[9];
              r26 = r25 == r18;
              r23 = void 0;
              if (r26) { block = 1100; continue; }
              r23 = r25.api;
            case 1100:
              handler = 1225;
              if (!r23) { block = 1178; continue; }
              r23 = r24.trim;
              r23 = Reflect.apply(r23, r24, []);
              if (r23 === r19) { block = 1178; continue; }
              r1[8] = r5;
              r23 = r17.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[28];
              r23 = Reflect.apply(r24, r20, [r23]);
              r23 = r23.pickLocalFiles;
              r24 = Reflect.apply(r23, r20, []);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1178:
              handler = 1225;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1197:
              handler = 1225;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1216:
              handler = 1225;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1225:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[9] = r23;
              r23 = r1[8];
              if (r21 === r23) { block = 1264; continue; }
              if (r5 === r23) { block = 1255; continue; }
              r1[10] = r22;
              block = 99; continue;
            case 1255:
              handler = -1;
              r1[10] = r5;
              block = 99; continue;
            case 1264:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1273:
              handler = -1;
              if (r3 === r5) { block = 1305; continue; }
              if (r3 === r4) { block = 1293; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1293:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1305:
              handler = -1;
              throw r0;
            case 1307:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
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

  // F34859
  function make34859(env) {
    return H.capture(function fn34859(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r0 = null;
      if (r3) {
        r2 = env;
        r1 = {};
        r5 = r1;
        r4 = r3;
        r3 = H.spread(r5, r4);
        r2 = r2[0];
        H.own(r1, "value", r2);
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F37757 · ?anon_0_
  function make37757(env) {
    return H.capture(function fn37757() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 308; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 271; continue; }
              handler = 260;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 152; continue; }
              r5 = 1;
              if (r3 === r5) { block = 143; continue; }
              if (r3 === r4) { block = 124; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[2];
              if (r8) { block = 105; continue; }
              r7 = r7.p;
              r8 = r7[30];
              r7 = r5[0];
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
            case 105:
              handler = 260;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 124:
              handler = 260;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 143:
              handler = 260;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 152:
              handler = 260;
              r5 = 1;
              if (r3 === r5) { block = 251; continue; }
              if (r3 === r4) { block = 232; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9 = r7[0];
              r8 = r9.projectWrites;
              r7 = r7[1];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 232:
              handler = 260;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 251:
              handler = 260;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 260:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 271:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 306; continue; }
              if (r3 === r4) { block = 294; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 294:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 306:
              handler = -1;
              throw r0;
            case 308:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F37758 · ?anon_0_
  function make37758(env) {
    return H.capture(function fn37758(arg1) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 679; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = null;
              r11 = void 0;
              r10 = env.p;
              r9 = r10.p;
              r8 = "image";
              if (r14 === r7) { block = 645; continue; }
            case 59:
              handler = 597;
              r2 = r4;
              r1[6] = r4;
              r14 = r1[5];
              if (r13 === r14) { block = 404; continue; }
              if (r5 === r14) { block = 374; continue; }
              if (r4 === r14) { block = 234; continue; }
              if (r3 === r5) { block = 225; continue; }
              if (r3 === r4) { block = 185; continue; }
              r14 = r1[1];
              r14[1] = r0;
              r14 = r14[1];
              r14 = r14.type;
              if (!(r14 === r8)) { block = 176; continue; }
              r16 = r1[1];
              r14 = r1[2];
              r14 = r14.p;
              r15 = r14[27];
              r14 = {uri: null, title: null};
              r17 = r16[1];
              r17 = r17.uri;
              r14.uri = r17;
              r16 = r16[1];
              r16 = r16.title;
              r14.title = r16;
              r14 = Reflect.apply(r15, r11, [r14]);
            case 176:
              handler = 597;
              r1[4] = r5;
              block = 334; continue;
            case 185:
              handler = 597;
              r1[4] = r13;
              r14 = r1[2];
              r14 = r14.p;
              r14 = r14[19];
              r14 = Reflect.apply(r14, r11, [r12]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 225:
              handler = 597;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 234:
              handler = 597;
              r17 = r1[1];
              r18 = r1[2];
              r14 = r1[3];
              r6 = r14;
              r1[4] = r5;
              r17[2] = r14;
              r16 = r18.p;
              r15 = r16[20];
              r14 = {path: null, reason: null};
              r19 = r17[0];
              r19 = r19.path;
              r14.path = r19;
              r18 = r18.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[27];
              r18 = Reflect.apply(r19, r11, [r18]);
              r18 = r18.errMsg;
              r17 = r17[2];
              r16 = r16[3];
              r16 = Reflect.apply(r18, r11, [r17, r16]);
              r14.reason = r16;
              r14 = Reflect.apply(r15, r11, [r14]);
            case 334:
              handler = 597;
              r1[4] = r13;
              r14 = r1[2];
              r14 = r14.p;
              r14 = r14[19];
              r14 = Reflect.apply(r14, r11, [r12]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 374:
              handler = 597;
              r15 = r1[2];
              r14 = r1[3];
              r6 = r14;
              r1[4] = r13;
              r15 = r15.p;
              r15 = r15[19];
              r15 = Reflect.apply(r15, r11, [r12]);
              throw r14;
            case 404:
              handler = 597;
              if (r3 === r5) { block = 588; continue; }
              if (r3 === r4) { block = 569; continue; }
              r1[2] = r10;
              r14 = H.scope(null);
              r1[1] = r14;
              r17 = r1[0];
              r14[0] = r17;
              r14[1] = r11;
              r16 = r9[32];
              if (r16) { block = 470; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 470:
              handler = 597;
              r14 = r9[20];
              r14 = Reflect.apply(r14, r11, [r12]);
              r15 = r9[19];
              r14 = r17.path;
              r14 = Reflect.apply(r15, r11, [r14]);
              r1[4] = r4;
              r14 = r10.p.p;
              r15 = r14[0];
              r14 = r14[1];
              r14 = r14[26];
              r14 = Reflect.apply(r15, r11, [r14]);
              r15 = r14.openPanelFile;
              r20 = r9[3];
              r24 = void 0;
              r23 = r16;
              r22 = r17;
              r21 = void 0;
              r15 = Reflect.apply(r15, r24, [r23, r22, r21, r20]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 569:
              handler = 597;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 588:
              handler = 597;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 597:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[3] = r14;
              r14 = r1[4];
              if (r13 === r14) { block = 636; continue; }
              if (r5 === r14) { block = 627; continue; }
              r1[5] = r4;
              block = 59; continue;
            case 627:
              handler = -1;
              r1[5] = r5;
              block = 59; continue;
            case 636:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 645:
              handler = -1;
              if (r3 === r5) { block = 677; continue; }
              if (r3 === r4) { block = 665; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 665:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 677:
              handler = -1;
              throw r0;
            case 679:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F37759 · ?anon_0_
  function make37759(env) {
    return H.capture(function fn37759(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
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
              if (r0 === r4) { block = 1241; continue; }
              r0 = arg2;
              r3 = arg1;
              r23 = r2;
              r7 = 3;
              r5 = 1;
              r22 = 0;
              r21 = void 0;
              r20 = "misc.files.pathCopied";
              r19 = 4;
              r18 = "code";
              r17 = 5;
              r16 = "web";
              r15 = 6;
              r14 = "share";
              r13 = null;
              r12 = "save";
              r11 = env.p;
              r10 = r11.p;
              r9 = "copy";
              r8 = "misc.files.savedToPhone";
              if (r23 === r7) { block = 1207; continue; }
            case 92:
              handler = 1159;
              r2 = r4;
              r1[7] = r4;
              r23 = r1[6];
              if (r22 === r23) { block = 634; continue; }
              if (r5 === r23) { block = 604; continue; }
              if (r4 === r23) { block = 464; continue; }
              if (r7 === r23) { block = 322; continue; }
              if (r19 === r23) { block = 262; continue; }
              if (r17 === r23) { block = 202; continue; }
              if (r3 === r5) { block = 193; continue; }
              if (!(r3 === r4)) { block = 406; continue; }
              r1[5] = r22;
              r23 = r1[3];
              r23 = r23.p;
              r23 = r23[19];
              r23 = Reflect.apply(r23, r21, [r13]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 193:
              handler = 1159;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 202:
              handler = 1159;
              if (r3 === r5) { block = 253; continue; }
              if (!(r3 === r4)) { block = 406; continue; }
              r1[5] = r22;
              r23 = r1[3];
              r23 = r23.p;
              r23 = r23[19];
              r23 = Reflect.apply(r23, r21, [r13]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 253:
              handler = 1159;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 262:
              handler = 1159;
              if (r3 === r5) { block = 313; continue; }
              if (!(r3 === r4)) { block = 406; continue; }
              r1[5] = r22;
              r23 = r1[3];
              r23 = r23.p;
              r23 = r23[19];
              r23 = Reflect.apply(r23, r21, [r13]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 313:
              handler = 1159;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 322:
              handler = 1159;
              if (r3 === r5) { block = 455; continue; }
              if (r3 === r4) { block = 415; continue; }
              r23 = r1[2];
              r23[1] = r0;
              r23 = r23[1];
              if (!r23) { block = 406; continue; }
              r25 = r1[3];
              r23 = r25.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[21];
              r23 = Reflect.apply(r24, r21, [r23]);
              r24 = r23.showToast;
              r23 = {text: null};
              r25 = r25.p;
              r25 = r25[3];
              r25 = Reflect.apply(r25, r21, [r8]);
              r23.text = r25;
              r23 = Reflect.apply(r24, r21, [r23]);
            case 406:
              handler = 1159;
              r1[5] = r5;
              block = 564; continue;
            case 415:
              handler = 1159;
              r1[5] = r22;
              r23 = r1[3];
              r23 = r23.p;
              r23 = r23[19];
              r23 = Reflect.apply(r23, r21, [r13]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 455:
              handler = 1159;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 464:
              handler = 1159;
              r26 = r1[2];
              r27 = r1[3];
              r23 = r1[4];
              r6 = r23;
              r1[5] = r5;
              r26[2] = r23;
              r25 = r27.p;
              r24 = r25[20];
              r23 = {path: null, reason: null};
              r28 = r26[0];
              r28 = r28.path;
              r23.path = r28;
              r27 = r27.p.p;
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[27];
              r27 = Reflect.apply(r28, r21, [r27]);
              r27 = r27.errMsg;
              r26 = r26[2];
              r25 = r25[3];
              r25 = Reflect.apply(r27, r21, [r26, r25]);
              r23.reason = r25;
              r23 = Reflect.apply(r24, r21, [r23]);
            case 564:
              handler = 1159;
              r1[5] = r22;
              r23 = r1[3];
              r23 = r23.p;
              r23 = r23[19];
              r23 = Reflect.apply(r23, r21, [r13]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 604:
              handler = 1159;
              r24 = r1[3];
              r23 = r1[4];
              r6 = r23;
              r1[5] = r22;
              r24 = r24.p;
              r24 = r24[19];
              r24 = Reflect.apply(r24, r21, [r13]);
              throw r23;
            case 634:
              handler = 1159;
              if (r3 === r5) { block = 1150; continue; }
              if (r3 === r4) { block = 1131; continue; }
              r1[3] = r11;
              r25 = H.scope(null);
              r1[2] = r25;
              r24 = r1[0];
              r25[0] = r24;
              r23 = r1[1];
              r25[1] = r21;
              r25 = r10[22];
              r25 = Reflect.apply(r25, r21, [r13]);
              if (r23 === r9) { block = 1036; continue; }
              r26 = r10[32];
              if (r26) { block = 720; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 720:
              handler = 1159;
              r25 = r10[20];
              r25 = Reflect.apply(r25, r21, [r13]);
              r27 = r10[19];
              r25 = r24.path;
              r25 = Reflect.apply(r27, r21, [r25]);
              r1[5] = r4;
              if (r23 === r12) { block = 971; continue; }
              if (r23 === r14) { block = 911; continue; }
              if (r23 === r18) { block = 838; continue; }
              r23 = r11.p.p;
              r25 = r23[0];
              r23 = r23[1];
              r23 = r23[26];
              r23 = Reflect.apply(r25, r21, [r23]);
              r25 = r23.previewPanelFile;
              r29 = r10[3];
              r33 = void 0;
              r32 = r26;
              r31 = r24;
              r30 = r16;
              r25 = Reflect.apply(r25, r33, [r32, r31, r30, r29]);
              r1[6] = r15;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r25;
              return r23;
            case 838:
              handler = 1159;
              r23 = r11.p.p;
              r25 = r23[0];
              r23 = r23[1];
              r23 = r23[26];
              r23 = Reflect.apply(r25, r21, [r23]);
              r25 = r23.previewPanelFile;
              r29 = r10[3];
              r33 = void 0;
              r32 = r26;
              r31 = r24;
              r30 = r18;
              r25 = Reflect.apply(r25, r33, [r32, r31, r30, r29]);
              r1[6] = r17;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r25;
              return r23;
            case 911:
              handler = 1159;
              r23 = r11.p.p;
              r25 = r23[0];
              r23 = r23[1];
              r23 = r23[26];
              r23 = Reflect.apply(r25, r21, [r23]);
              r23 = r23.sharePanelFile;
              r25 = Reflect.apply(r23, r21, [r26, r24]);
              r1[6] = r19;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r25;
              return r23;
            case 971:
              handler = 1159;
              r23 = r11.p.p;
              r25 = r23[0];
              r23 = r23[1];
              r23 = r23[26];
              r23 = Reflect.apply(r25, r21, [r23]);
              r25 = r23.savePanelFile;
              r23 = r10[3];
              r25 = Reflect.apply(r25, r21, [r26, r24, r23]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r25;
              return r23;
            case 1036:
              handler = 1159;
              r23 = r11.p.p;
              r25 = r23[4];
              r26 = r25.Clipboard;
              r25 = r26.setString;
              r24 = r24.path;
              r24 = Reflect.apply(r25, r26, [r24]);
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[21];
              r23 = Reflect.apply(r24, r21, [r23]);
              r24 = r23.showToast;
              r23 = {text: null};
              r25 = r10[3];
              r25 = Reflect.apply(r25, r21, [r20]);
              r23.text = r25;
              r23 = Reflect.apply(r24, r21, [r23]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1131:
              handler = 1159;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1150:
              handler = 1159;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1159:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[4] = r23;
              r23 = r1[5];
              if (r22 === r23) { block = 1198; continue; }
              if (r5 === r23) { block = 1189; continue; }
              r1[6] = r4;
              block = 92; continue;
            case 1189:
              handler = -1;
              r1[6] = r5;
              block = 92; continue;
            case 1198:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1207:
              handler = -1;
              if (r3 === r5) { block = 1239; continue; }
              if (r3 === r4) { block = 1227; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1227:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1239:
              handler = -1;
              throw r0;
            case 1241:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r32 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r32);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37760 · ?anon_0_
  function make37760(env) {
    return H.capture(function fn37760(arg1) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 892; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = "misc.files.delete";
              r14 = void 0;
              r13 = "misc.files.deleteConfirm";
              r12 = env.p;
              r11 = r12.p;
              r10 = null;
              r9 = 4;
              r8 = "misc.files.deleted";
              if (r17 === r7) { block = 858; continue; }
            case 70:
              handler = 810;
              r2 = r4;
              r1[6] = r4;
              r17 = r1[5];
              if (r16 === r17) { block = 596; continue; }
              if (r5 === r17) { block = 411; continue; }
              if (r4 === r17) { block = 381; continue; }
              if (r7 === r17) { block = 241; continue; }
              if (r3 === r5) { block = 232; continue; }
              if (r3 === r4) { block = 192; continue; }
              r17 = r1[2];
              r18 = r17.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[21];
              r18 = Reflect.apply(r19, r14, [r18]);
              r19 = r18.showToast;
              r18 = {text: null};
              r17 = r17.p;
              r20 = r17[3];
              r20 = Reflect.apply(r20, r14, [r8]);
              r18.text = r20;
              r18 = Reflect.apply(r19, r14, [r18]);
              r17 = r17[17];
              r17 = Reflect.apply(r17, r14, []);
              r1[4] = r5;
              block = 341; continue;
            case 192:
              handler = 810;
              r1[4] = r16;
              r17 = r1[2];
              r17 = r17.p;
              r17 = r17[19];
              r17 = Reflect.apply(r17, r14, [r10]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 232:
              handler = 810;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 241:
              handler = 810;
              r20 = r1[1];
              r21 = r1[2];
              r17 = r1[3];
              r6 = r17;
              r1[4] = r5;
              r20[1] = r17;
              r19 = r21.p;
              r18 = r19[20];
              r17 = {path: null, reason: null};
              r22 = r20[0];
              r22 = r22.path;
              r17.path = r22;
              r21 = r21.p.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[27];
              r21 = Reflect.apply(r22, r14, [r21]);
              r21 = r21.errMsg;
              r20 = r20[1];
              r19 = r19[3];
              r19 = Reflect.apply(r21, r14, [r20, r19]);
              r17.reason = r19;
              r17 = Reflect.apply(r18, r14, [r17]);
            case 341:
              handler = 810;
              r1[4] = r16;
              r17 = r1[2];
              r17 = r17.p;
              r17 = r17[19];
              r17 = Reflect.apply(r17, r14, [r10]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 381:
              handler = 810;
              r18 = r1[2];
              r17 = r1[3];
              r6 = r17;
              r1[4] = r16;
              r18 = r18.p;
              r18 = r18[19];
              r18 = Reflect.apply(r18, r14, [r10]);
              throw r17;
            case 411:
              handler = 810;
              if (r3 === r5) { block = 587; continue; }
              if (r3 === r4) { block = 568; continue; }
              if (r0) { block = 447; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 447:
              handler = 810;
              r17 = r1[1];
              r18 = r1[2];
              r18 = r18.p;
              r19 = r18[20];
              r19 = Reflect.apply(r19, r14, [r10]);
              r18 = r18[19];
              r17 = r17[0];
              r17 = r17.path;
              r17 = Reflect.apply(r18, r14, [r17]);
              r18 = r1[1];
              r17 = r1[2];
              r1[4] = r4;
              r17 = r17.p;
              r19 = r17[9];
              r20 = r19.api;
              r19 = r20.deleteFile;
              r18 = r18[0];
              r18 = r18.path;
              r17 = r17[9];
              r17 = r17.sessionId;
              r18 = Reflect.apply(r19, r20, [r18, r17]);
              r1[5] = r9;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 568:
              handler = 810;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 587:
              handler = 810;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 596:
              handler = 810;
              if (r3 === r5) { block = 801; continue; }
              if (r3 === r4) { block = 782; continue; }
              r1[2] = r12;
              r17 = H.scope(null);
              r1[1] = r17;
              r21 = r1[0];
              r17[0] = r21;
              r17 = r11[22];
              r17 = Reflect.apply(r17, r14, [r10]);
              r18 = r11[9];
              r19 = r18 == r10;
              r17 = void 0;
              if (r19) { block = 659; continue; }
              r17 = r18.api;
            case 659:
              handler = 810;
              if (r17) { block = 681; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 681:
              handler = 810;
              r18 = r11[4];
              r17 = {title: null, message: null, confirmText: null, destructive: true};
              r19 = r11[3];
              r19 = Reflect.apply(r19, r14, [r15]);
              r17.title = r19;
              r20 = r11[3];
              r19 = {name: null};
              r21 = r21.name;
              r19.name = r21;
              r19 = Reflect.apply(r20, r14, [r13, r19]);
              r17.message = r19;
              r19 = r11[3];
              r19 = Reflect.apply(r19, r14, [r15]);
              r17.confirmText = r19;
              r18 = Reflect.apply(r18, r14, [r17]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 782:
              handler = 810;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 801:
              handler = 810;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 810:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[3] = r17;
              r17 = r1[4];
              if (r16 === r17) { block = 849; continue; }
              if (r5 === r17) { block = 840; continue; }
              r1[5] = r7;
              block = 70; continue;
            case 840:
              handler = -1;
              r1[5] = r4;
              block = 70; continue;
            case 849:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 858:
              handler = -1;
              if (r3 === r5) { block = 890; continue; }
              if (r3 === r4) { block = 878; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 878:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 890:
              handler = -1;
              throw r0;
            case 892:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F37761 · _loop
  function make37761(env) {
    return H.capture(function _loop() {
      const scope = H.scope(env);
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make38690(scope));
    }, env);
  }

  // F38690 · _loop
  function make38690(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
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
              if (r0 === r4) { block = 836; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = void 0;
              r16 = null;
              r15 = "misc.files.uploading";
              r14 = globalThis;
              r13 = "/";
              r12 = " ";
              r11 = "";
              r10 = env.p;
              r9 = r10.p;
              r8 = "misc.files.uploadDenied";
              if (r19 === r7) { block = 802; continue; }
            case 77:
              handler = 767;
              r2 = r4;
              r1[6] = r4;
              r19 = r1[5];
              if (r18 === r19) { block = 391; continue; }
              if (r5 === r19) { block = 178; continue; }
              if (r3 === r5) { block = 169; continue; }
              if (r3 === r4) { block = 146; continue; }
              r20 = r1[2];
              r19 = r20[2];
              r19 = r19 + r5;
              r20[2] = r19;
              r1[4] = r18;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: void 0, done: true};
              return r19;
            case 146:
              handler = 767;
              r1[4] = r18;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 169:
              handler = 767;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 178:
              handler = 767;
              r21 = r1[1];
              r19 = r1[2];
              r20 = r1[3];
              r6 = r20;
              r1[4] = r18;
              r21[2] = r20;
              r19 = r19.p;
              r19 = r19[31];
              r19 = r19.current;
              if (r19) { block = 372; continue; }
              r19 = r1[1];
              r21 = r1[2];
              r20 = r21.p.p;
              r23 = r20[0];
              r22 = r20[1];
              r22 = r22[27];
              r22 = Reflect.apply(r23, r17, [r22]);
              r23 = r22.errMsg;
              r22 = r19[2];
              r21 = r21.p;
              r21 = r21[3];
              r21 = Reflect.apply(r23, r17, [r22, r21]);
              r19[1] = r21;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[21];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.showToast;
              r19 = r19[1];
              if (!(r19 === r11)) { block = 326; continue; }
              r19 = r1[2];
              r19 = r19.p;
              r19 = r19[3];
              r21 = Reflect.apply(r19, r17, [r8]);
              block = 334; continue;
            case 326:
              handler = 767;
              r19 = r1[1];
              r21 = r19[1];
            case 334:
              handler = 767;
              r19 = {text: null, tone: "warn"};
              r19.text = r21;
              r19 = Reflect.apply(r20, r17, [r19]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: 0, done: true};
              return r19;
            case 372:
              handler = 767;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: 0, done: true};
              return r19;
            case 391:
              handler = 767;
              if (r3 === r5) { block = 758; continue; }
              if (r3 === r4) { block = 739; continue; }
              r1[2] = r10;
              r25 = H.scope(r9);
              r1[1] = r25;
              r25[0] = r17;
              r25[1] = r17;
              r19 = r9[31];
              r19 = r19.current;
              if (r19) { block = 720; continue; }
              r20 = r10[1];
              r19 = r10[5];
              r22 = r20[r19];
              r19 = r9[3];
              r32 = Reflect.apply(r19, r17, [r15]);
              r19 = r10[5];
              r20 = r10[1];
              r28 = r20.length;
              r20 = H.globalValue("HermesInternal");
              r20 = r20.concat;
              r30 = r19 + r5;
              r33 = r11;
              r31 = r12;
              r29 = r13;
              r20 = Reflect.apply(r20, r33, [r32, r31, r30, r29, r28]);
              r25[0] = r20;
              r19 = r9[28];
              r19 = Reflect.apply(r19, r17, [r20]);
              r1[4] = r5;
              r24 = r10.p.p;
              r20 = r24[0];
              r19 = r24[1];
              r19 = r19[29];
              r19 = Reflect.apply(r20, r17, [r19]);
              r21 = r19.uploadFileToHost;
              r23 = r9[9];
              r20 = r23.api;
              r26 = {destPath: null, sessionId: null};
              r19 = r10[0];
              r26.destPath = r19;
              r19 = r23.sessionId;
              r1[0] = r19;
              if (!(r19 == r16)) { block = 589; continue; }
              r1[0] = r17;
            case 589:
              handler = 767;
              r19 = {dest: null, onWaiting: null, shouldStop: null, line: null};
              r27 = r1[0];
              r26.sessionId = r27;
              r19.dest = r26;
              r25 = make39117(r25);
              r19.onWaiting = r25;
              r25 = make39118(r9);
              r19.shouldStop = r25;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[30];
              r24 = Reflect.apply(r25, r17, [r24]);
              r24 = r24.lineOfChannel;
              r23 = r23.api;
              r25 = r23.session;
              r26 = r25 == r16;
              r23 = void 0;
              if (r26) { block = 677; continue; }
              r23 = r25.connectionChannel;
            case 677:
              handler = 767;
              r23 = Reflect.apply(r24, r17, [r23]);
              r19.line = r23;
              r20 = Reflect.apply(r21, r17, [r20, r22, r19]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 720:
              handler = 767;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: 0, done: true};
              return r19;
            case 739:
              handler = 767;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 758:
              handler = 767;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 767:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[3] = r19;
              r19 = r1[4];
              if (r18 === r19) { block = 793; continue; }
              r1[5] = r5;
              block = 77; continue;
            case 793:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 802:
              handler = -1;
              if (r3 === r5) { block = 834; continue; }
              if (r3 === r4) { block = 822; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 822:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 834:
              handler = -1;
              throw r0;
            case 836:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r32 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r32);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39117 · onWaiting
  function make39117(env) {
    return H.capture(function onWaiting(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env.p;
      r2 = r3[28];
      r1 = arg1;
      if (!(r1)) {
        r1 = env;
        r1 = r1[0];
      } else {
        r4 = r3[3];
        r3 = "misc.files.waitingNetwork";
        r0 = void 0;
        r1 = Reflect.apply(r4, r0, [r3]);
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F39118 · shouldStop
  function make39118(env) {
    return H.capture(function shouldStop() {
      const value = env[31];
      return value.current;
    }, env);
  }

  return make2709(void 0);
};
