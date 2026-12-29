// Metro 1522 · DeviceNetworkScreen
module.exports = function(H) {
  // F1523
  function make1523(env) {
    return H.capture(function module1522(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make10961(scope);
      scope[16] = make10962(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make10963(scope);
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
      const value16 = dependencies[10];
      const imported11 = metroRequire(value16);
      const get_LINE_ORDER = imported11.LINE_ORDER;
      const value17 = [];
      H.append(value17, get_LINE_ORDER, 0);
      scope[9] = value17;
      const value18 = {startFailed: "devices.tunnel.startFailed", noModule: "devices.tunnel.noModule", noKey: "devices.tunnel.noKey", requestFailed: "devices.tunnel.requestFailed", hostRefused: "devices.tunnel.hostRefused", hostRejected: "devices.tunnel.hostRejected"};
      scope[10] = value18;
      const value19 = {ipv6: "devices.network.routeIpv6", relay: "devices.channel.relay", direct: "devices.channel.direct", lan: "devices.channel.lan", tunnel: "devices.channel.tunnel", p2p: "devices.channel.p2p", tcp: "devices.channel.tcp", cloudflare: "devices.channel.cloudflare", custom: "devices.channel.custom"};
      scope[11] = value19;
      scope[12] = 8000;
      scope[13] = 80;
      scope[14] = 200;
      scope[15] = 15000;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value20 = {flex: null, container: null, sectionTitle: null, card: null, row: null, rowDim: null, rowMain: null, rowTitle: null, rowSummary: null, rowRight: null, rowLatency: null, tick: null, results: null, resultRow: null, resultCopy: null, resultName: null, resultNote: null, resultValue: null, detailsCard: null, detailsText: null, inUseText: null, sectionHeader: null, sectionTitleInHeader: null, headerActions: null, linkButton: null, currentAddressTitle: null, addressesCard: null, addressField: null, addressLabelRow: null, addressLabel: null, addressHint: null, syncNoteCopy: null, addressNote: null, errorText: null, errorBanner: null};
      const value21 = {flex: 1};
      value20.flex = value21;
      const value22 = {paddingHorizontal: 20, paddingBottom: 40};
      value20.container = value22;
      const value23 = {fontSize: 16, fontWeight: "700", marginBottom: 10};
      value20.sectionTitle = value23;
      const value24 = {borderRadius: 14, borderCurve: "continuous", overflow: "hidden"};
      value20.card = value24;
      const value25 = {flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 16, paddingVertical: 13};
      value20.row = value25;
      const value26 = {opacity: 0.55};
      value20.rowDim = value26;
      const value27 = {flex: 1, gap: 3};
      value20.rowMain = value27;
      const value28 = {fontSize: 15, fontWeight: "600"};
      value20.rowTitle = value28;
      const value29 = {fontSize: 12.5, lineHeight: 18};
      value20.rowSummary = value29;
      const value30 = {flexDirection: "row", alignItems: "center", gap: 10};
      value20.rowRight = value30;
      const value31 = {fontSize: 13, fontWeight: "600", fontVariant: null};
      const value32 = ["tabular-nums"];
      value31.fontVariant = value32;
      value20.rowLatency = value31;
      const value33 = {width: 22, height: 22, borderRadius: 11, borderWidth: 1, alignItems: "center", justifyContent: "center"};
      value20.tick = value33;
      const value34 = {marginTop: 12, paddingHorizontal: 16};
      value20.results = value34;
      const value35 = {flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 13};
      value20.resultRow = value35;
      const value36 = {flex: 1, minWidth: 0};
      value20.resultCopy = value36;
      const value37 = {fontSize: 13, fontWeight: "600"};
      value20.resultName = value37;
      const value38 = {fontSize: 12, lineHeight: 17, marginTop: 3};
      value20.resultNote = value38;
      const value39 = {fontSize: 12, fontWeight: "600", textAlign: "right", flexShrink: 0, maxWidth: "45%"};
      value20.resultValue = value39;
      const value40 = {borderRadius: 12, borderCurve: "continuous", borderWidth: null, padding: 14, gap: 8};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value40.borderWidth = get_hairlineWidth;
      value20.detailsCard = value40;
      const value41 = {fontSize: 12, lineHeight: 18};
      value20.detailsText = value41;
      const value42 = {fontWeight: "600"};
      value20.inUseText = value42;
      const value43 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 28, marginBottom: 10};
      value20.sectionHeader = value43;
      const value44 = {marginBottom: 0};
      value20.sectionTitleInHeader = value44;
      const value45 = {flexDirection: "row", alignItems: "center", gap: 16};
      value20.headerActions = value45;
      const value46 = {fontSize: 13, fontWeight: "600"};
      value20.linkButton = value46;
      const value47 = {marginTop: 24};
      value20.currentAddressTitle = value47;
      const value48 = {paddingHorizontal: 16};
      value20.addressesCard = value48;
      const value49 = {paddingVertical: 12, gap: 7};
      value20.addressField = value49;
      const value50 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12};
      value20.addressLabelRow = value50;
      const value51 = {fontSize: 12, fontWeight: "600", flexShrink: 1};
      value20.addressLabel = value51;
      const value52 = {fontSize: 12, lineHeight: 16, marginTop: 6};
      value20.addressHint = value52;
      const value53 = {flex: 1, minWidth: 0, fontSize: 12, lineHeight: 16};
      value20.syncNoteCopy = value53;
      const value54 = {fontSize: 12, lineHeight: 18, marginTop: 10};
      value20.addressNote = value54;
      const value55 = {fontSize: 12.5, lineHeight: 18, marginTop: 10};
      value20.errorText = value55;
      const value56 = {paddingHorizontal: 16, paddingTop: 8};
      value20.errorBanner = value56;
      const value57 = Reflect.apply(get_create, get_StyleSheet, [value20]);
      scope[17] = value57;
      return void 0;
    }, env);
  }

  // F10961 · useForegroundInterval
  function make10961(env) {
    return H.capture(function useForegroundInterval(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[3];
      const get_useRef = value.useRef;
      const value2 = get_useRef(arg2);
      scope[1] = value2;
      value2.current = arg2;
      const value3 = env[0];
      const value4 = env[1];
      const value5 = value4[8];
      const value6 = value3(value5);
      const get_usePageVisible = value6.usePageVisible;
      const value7 = get_usePageVisible();
      scope[2] = value7;
      const get_useEffect = value.useEffect;
      const value8 = [];
      value8[0] = arg1;
      value8[1] = value7;
      const value9 = make22856(scope);
      get_useEffect(value9, value8);
      return void 0;
    }, env);
  }

  // F10962 · trimmed
  function make10962(env) {
    return H.capture(function trimmed(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r2 = arg1;
      r0 = "";
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r0 = Reflect.apply(r1, r2, []);
      }
      return r0;
    }, env);
  }

  // F10963 · DeviceNetworkScreen
  function make10963(env) {
    return H.capture(function DeviceNetworkScreen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, step, caught;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r42 = env;
            r27 = H.scope(env);
            r1 = arg1;
            r0 = r1.api;
            r27[0] = r0;
            r8 = r1.onBack;
            r1 = r1.onChange;
            r27[1] = r1;
            r4 = void 0;
            r27[2] = r4;
            r27[3] = r4;
            r27[4] = r4;
            r27[5] = r4;
            r27[6] = r4;
            r27[7] = r4;
            r27[8] = r4;
            r27[9] = r4;
            r27[10] = r4;
            r27[11] = r4;
            r27[12] = r4;
            r27[13] = r4;
            r27[14] = r4;
            r27[15] = r4;
            r27[16] = r4;
            r27[17] = r4;
            r27[18] = r4;
            r27[19] = r4;
            r27[20] = r4;
            r27[21] = r4;
            r27[22] = r4;
            r27[23] = r4;
            r27[24] = r4;
            r27[25] = r4;
            r27[26] = r4;
            r27[27] = r4;
            r27[28] = r4;
            r27[29] = r4;
            r27[30] = r4;
            r27[31] = r4;
            r27[32] = r4;
            r27[33] = r4;
            r27[34] = r4;
            r27[35] = r4;
            r27[36] = r4;
            r27[37] = r4;
            r27[38] = r4;
            r27[39] = r4;
            r27[40] = r4;
            r27[41] = r4;
            r27[42] = r4;
            r27[43] = r4;
            r27[44] = r4;
            r27[45] = r4;
            r27[46] = r4;
            r27[47] = r4;
            r27[48] = r4;
            r27[49] = r4;
            r27[50] = r4;
            r27[51] = r4;
            r27[52] = r4;
            r27[53] = r4;
            r27[54] = r4;
            r27[57] = r4;
            r27[58] = r4;
            r27[59] = r4;
            r27[60] = r4;
            r27[61] = r4;
            r27[62] = r4;
            r27[63] = r4;
            r27[64] = r4;
            r27[65] = r4;
            r27[68] = r4;
            r10 = make22857(r27);
            r27[55] = r10;
            r1 = make22858(r27);
            r27[56] = r1;
            r1 = make22859(r27);
            r27[66] = r1;
            r1 = make22860(r27);
            r27[67] = r1;
            r64 = r42[0];
            r63 = r42[1];
            r1 = r63[11];
            r1 = Reflect.apply(r64, r4, [r1]);
            r1 = r1.useTheme;
            r1 = Reflect.apply(r1, r4, []);
            r24 = r1.colors;
            r27[2] = r24;
            r1 = r63[12];
            r1 = Reflect.apply(r64, r4, [r1]);
            r1 = r1.useT;
            r22 = Reflect.apply(r1, r4, []);
            r27[3] = r22;
            r1 = r63[13];
            r1 = Reflect.apply(r64, r4, [r1]);
            r1 = r1.useHardwareBack;
            r1 = Reflect.apply(r1, r4, [r8]);
            r20 = r0.session;
            r27[4] = r20;
            r2 = r42[3];
            r3 = r2.useCallback;
            r1 = [];
            r1[0] = r20;
            r1[1] = r0;
            r0 = make22861(r27);
            r6 = Reflect.apply(r3, r4, [r0, r1]);
            r27[5] = r6;
            r0 = r2.useRef;
            r37 = "";
            r0 = Reflect.apply(r0, r4, [r37]);
            r27[6] = r0;
            r0 = r2.useState;
            r48 = 0;
            r0 = Reflect.apply(r0, r4, [r48]);
            r5 = r0;
            r1 = H.begin(r5);
            r0 = r5;
            step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
            r0 = r1;
            r0 = r0 === r4;
            r3 = void 0;
            if (r0) { block = 526; continue; }
            step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
            r5 = r1;
            r5 = r5 === r4;
            r3 = void 0;
            r0 = r5;
            if (r5) { block = 526; continue; }
            r3 = r7;
            r0 = r5;
          case 526:
            r27[7] = r3;
            if (r0) { block = 539; continue; }
            r0 = r1;
            H.close(r0, false);
          case 539:
            r0 = r2.useState;
            r0 = Reflect.apply(r0, r4, [r48]);
            r9 = r0;
            r3 = H.begin(r9);
            r0 = r9;
            step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
            r0 = r3;
            r5 = r0 === r4;
            r0 = void 0;
            if (r5) { block = 577; continue; }
            r0 = r7;
          case 577:
            r7 = void 0;
            if (r5) { block = 607; continue; }
            step = H.next(r3); if (step) { r11 = step.value; } else { r3 = r11 = void 0; };
            r9 = r3;
            r9 = r9 === r4;
            r7 = void 0;
            r5 = r9;
            if (r9) { block = 607; continue; }
            r7 = r11;
            r5 = r9;
          case 607:
            r27[8] = r7;
            if (r5) { block = 617; continue; }
            H.close(r3, false);
          case 617:
            r5 = r2.useEffect;
            r3 = [];
            r3[0] = r6;
            r3[1] = r0;
            r0 = make22862(r27);
            r0 = Reflect.apply(r5, r4, [r0, r3]);
            r11 = r42[8];
            r3 = 2000;
            r0 = make22863(r27);
            r0 = Reflect.apply(r11, r4, [r3, r0]);
            r5 = r42[16];
            r3 = r20.tailcat;
            r16 = null;
            r6 = r3 == r16;
            r0 = void 0;
            if (r6) { block = 693; continue; }
            r0 = r3.address;
          case 693:
            r0 = Reflect.apply(r5, r4, [r0]);
            r27[9] = r0;
            r6 = r2.useState;
            r3 = {route: "unknown"};
            r6 = Reflect.apply(r6, r4, [r3]);
            r9 = r6;
            r3 = H.begin(r9);
            r6 = r9;
            step = H.next(r3); if (step) { r7 = step.value; } else { r3 = r7 = void 0; };
            r6 = r3;
            r6 = r6 === r4;
            r41 = void 0;
            if (r6) { block = 750; continue; }
            r41 = r7;
          case 750:
            r7 = void 0;
            if (r6) { block = 780; continue; }
            step = H.next(r3); if (step) { r12 = step.value; } else { r3 = r12 = void 0; };
            r9 = r3;
            r9 = r9 === r4;
            r7 = void 0;
            r6 = r9;
            if (r9) { block = 780; continue; }
            r7 = r12;
            r6 = r9;
          case 780:
            r27[10] = r7;
            if (r6) { block = 790; continue; }
            H.close(r3, false);
          case 790:
            r47 = r41.route;
            r6 = r2.useEffect;
            r3 = [];
            r3[0] = r0;
            r0 = make22864(r27);
            r0 = Reflect.apply(r6, r4, [r0, r3]);
            r0 = r20.lanBaseUrl;
            r0 = Reflect.apply(r5, r4, [r0]);
            if (r0) { block = 875; continue; }
            r6 = r20.lanCandidates;
            if (r6) { block = 847; continue; }
            r6 = [];
          case 847:
            r3 = r6.map;
            r7 = Reflect.apply(r3, r6, [r5]);
            r6 = r7.find;
            r3 = globalThis;
            r3 = H.globalValue("Boolean");
            r0 = Reflect.apply(r6, r7, [r3]);
          case 875:
            if (r0) { block = 881; continue; }
            r0 = r37;
          case 881:
            r27[11] = r0;
            r34 = globalThis;
            r3 = H.globalValue("Boolean");
            r21 = Reflect.apply(r3, r4, [r0]);
            r27[12] = r21;
            r3 = r20.lanManualBaseUrl;
            r51 = Reflect.apply(r5, r4, [r3]);
            r3 = H.globalValue("Boolean");
            r19 = Reflect.apply(r3, r4, [r51]);
            r27[13] = r19;
            r3 = r63[16];
            r3 = Reflect.apply(r64, r4, [r3]);
            r3 = r3.directChannelKind;
            r52 = Reflect.apply(r3, r4, [r0]);
            r3 = r20.relayBaseUrl;
            r35 = Reflect.apply(r5, r4, [r3]);
            r27[14] = r35;
            r3 = H.globalValue("Boolean");
            r23 = Reflect.apply(r3, r4, [r35]);
            r27[15] = r23;
            r38 = r20.hostCloudflare;
            r53 = r0;
            if (!(r38 == r16)) { block = 993; continue; }
            r38 = null;
          case 993:
            r3 = r38 == r16;
            r0 = void 0;
            if (r3) { block = 1007; continue; }
            r0 = r38.url;
          case 1007:
            r0 = Reflect.apply(r5, r4, [r0]);
            if (r0) { block = 1026; continue; }
            r3 = r20.cloudflareBaseUrl;
            r0 = Reflect.apply(r5, r4, [r3]);
          case 1026:
            r3 = H.globalValue("Boolean");
            r3 = Reflect.apply(r3, r4, [r0]);
            r27[16] = r3;
            r9 = r2.useMemo;
            r7 = [];
            r7[0] = r3;
            r6 = make22865(r27);
            r54 = Reflect.apply(r9, r4, [r6, r7]);
            r27[17] = r54;
            r6 = r63[14];
            r6 = Reflect.apply(r64, r4, [r6]);
            r6 = r6.relayAddressesOf;
            r9 = Reflect.apply(r6, r4, [r20]);
            r7 = r9.filter;
            r6 = make22866(r27);
            r9 = Reflect.apply(r7, r9, [r6]);
            r7 = r9.map;
            r6 = make22867(r27);
            r31 = Reflect.apply(r7, r9, [r6]);
            r6 = r63[17];
            r6 = Reflect.apply(r64, r4, [r6]);
            r6 = r6.displayIpv6Address;
            r50 = Reflect.apply(r6, r4, [r20]);
            r6 = H.globalValue("Boolean");
            r18 = Reflect.apply(r6, r4, [r50]);
            r27[18] = r18;
            r6 = r20.tunnelBaseUrl;
            r6 = Reflect.apply(r5, r4, [r6]);
            r7 = H.globalValue("Boolean");
            r9 = r20.tailcat;
            r12 = r9 == r16;
            r36 = r0;
            r0 = void 0;
            if (r12) { block = 1195; continue; }
            r0 = r9.address;
          case 1195:
            r0 = Reflect.apply(r5, r4, [r0]);
            r14 = Reflect.apply(r7, r4, [r0]);
            if (!r14) { block = 1219; continue; }
            r0 = H.globalValue("Boolean");
            r14 = Reflect.apply(r0, r4, [r6]);
          case 1219:
            r27[19] = r14;
            r0 = r20.p2pBaseUrl;
            r45 = Reflect.apply(r5, r4, [r0]);
            r17 = r20.hostP2P;
            if (!(r17 == r16)) { block = 1246; continue; }
            r17 = null;
          case 1246:
            r27[20] = r17;
            r0 = r20.tcpTarget;
            r39 = Reflect.apply(r5, r4, [r0]);
            r0 = r20.tcpBaseUrl;
            r6 = Reflect.apply(r5, r4, [r0]);
            r0 = H.globalValue("Boolean");
            r12 = Reflect.apply(r0, r4, [r6]);
            r27[21] = r12;
            r0 = r20.p2p;
            r6 = r0 == r16;
            r15 = void 0;
            if (r6) { block = 1308; continue; }
            r15 = r0.peerKey;
          case 1308:
            r27[22] = r15;
            r6 = r2.useState;
            r0 = "none";
            r6 = Reflect.apply(r6, r4, [r0]);
            r9 = r6;
            r0 = H.begin(r9);
            r6 = r9;
            step = H.next(r0); if (step) { r7 = step.value; } else { r0 = r7 = void 0; };
            r6 = r0;
            r6 = r6 === r4;
            r49 = void 0;
            if (r6) { block = 1354; continue; }
            r49 = r7;
          case 1354:
            r27[23] = r49;
            r7 = void 0;
            if (r6) { block = 1388; continue; }
            step = H.next(r0); if (step) { r13 = step.value; } else { r0 = r13 = void 0; };
            r9 = r0;
            r9 = r9 === r4;
            r7 = void 0;
            r6 = r9;
            if (r9) { block = 1388; continue; }
            r7 = r13;
            r6 = r9;
          case 1388:
            r27[24] = r7;
            if (r6) { block = 1398; continue; }
            H.close(r0, false);
          case 1398:
            r0 = r2.useState;
            r6 = Reflect.apply(r0, r4, [r37]);
            r9 = r6;
            r0 = H.begin(r9);
            r6 = r9;
            step = H.next(r0); if (step) { r7 = step.value; } else { r0 = r7 = void 0; };
            r6 = r0;
            r6 = r6 === r4;
            r43 = void 0;
            if (r6) { block = 1436; continue; }
            r43 = r7;
          case 1436:
            r7 = void 0;
            if (r6) { block = 1466; continue; }
            step = H.next(r0); if (step) { r13 = step.value; } else { r0 = r13 = void 0; };
            r9 = r0;
            r9 = r9 === r4;
            r7 = void 0;
            r6 = r9;
            if (r9) { block = 1466; continue; }
            r7 = r13;
            r6 = r9;
          case 1466:
            r27[25] = r7;
            if (r6) { block = 1476; continue; }
            H.close(r0, false);
          case 1476:
            r0 = "open";
            r40 = r49 === r0;
            r13 = r40;
            if (!r13) { block = 1501; continue; }
            r0 = H.globalValue("Boolean");
            r13 = Reflect.apply(r0, r4, [r45]);
          case 1501:
            r27[26] = r13;
            r0 = r2.useState;
            r6 = false;
            r7 = Reflect.apply(r0, r4, [r6]);
            r25 = r7;
            r0 = H.begin(r25);
            r7 = r25;
            step = H.next(r0); if (step) { r9 = step.value; } else { r0 = r9 = void 0; };
            r7 = r0;
            r7 = r7 === r4;
            r44 = void 0;
            if (r7) { block = 1545; continue; }
            r44 = r9;
          case 1545:
            r27[27] = r44;
            r9 = void 0;
            if (r7) { block = 1579; continue; }
            step = H.next(r0); if (step) { r26 = step.value; } else { r0 = r26 = void 0; };
            r25 = r0;
            r25 = r25 === r4;
            r9 = void 0;
            r7 = r25;
            if (r25) { block = 1579; continue; }
            r9 = r26;
            r7 = r25;
          case 1579:
            r27[28] = r9;
            if (r7) { block = 1589; continue; }
            H.close(r0, false);
          case 1589:
            r0 = r2.useRef;
            r0 = Reflect.apply(r0, r4, [r48]);
            r27[29] = r0;
            r0 = r2.useRef;
            r0 = Reflect.apply(r0, r4, [r37]);
            r27[30] = r0;
            r0 = r2.useRef;
            r0 = Reflect.apply(r0, r4, [r16]);
            r27[31] = r0;
            r9 = r2.useEffect;
            r7 = [];
            r7[0] = r15;
            r0 = r20.p2p;
            r26 = r0 == r16;
            r25 = void 0;
            if (r26) { block = 1664; continue; }
            r25 = r0.port;
          case 1664:
            r0 = make22868(r27);
            r7[1] = r25;
            r7[2] = r45;
            r25 = r20.p2p;
            r7[3] = r25;
            r7[4] = r17;
            r0 = Reflect.apply(r9, r4, [r0, r7]);
            r7 = 3000;
            r0 = make22869(r27);
            r0 = Reflect.apply(r11, r4, [r7, r0]);
            r7 = r20.channelMode;
            r0 = "lan";
            if (r7 === r0) { block = 1844; continue; }
            r7 = r20.channelMode;
            r0 = "direct";
            if (r7 === r0) { block = 1844; continue; }
            r7 = r20.channelMode;
            r0 = "wan";
            if (r7 === r0) { block = 1844; continue; }
            r7 = r20.channelMode;
            r0 = "ipv6";
            if (r7 === r0) { block = 1844; continue; }
            r7 = r20.channelMode;
            r0 = "tunnel";
            if (r7 === r0) { block = 1844; continue; }
            r7 = r20.channelMode;
            r0 = "p2p";
            if (r7 === r0) { block = 1844; continue; }
            r7 = r20.channelMode;
            r0 = "tcp";
            if (r7 === r0) { block = 1844; continue; }
            r7 = r20.channelMode;
            r0 = "cloudflare";
            if (r7 === r0) { block = 1844; continue; }
            r7 = r20.channelMode;
            r9 = "auto";
            r0 = "custom";
            if (!(r7 === r0)) { block = 1850; continue; }
          case 1844:
            r9 = r20.channelMode;
          case 1850:
            r0 = r2.useState;
            r7 = Reflect.apply(r0, r4, [r16]);
            r26 = r7;
            r0 = H.begin(r26);
            r7 = r26;
            step = H.next(r0); if (step) { r25 = step.value; } else { r0 = r25 = void 0; };
            r7 = r0;
            r7 = r7 === r4;
            r33 = void 0;
            if (r7) { block = 1888; continue; }
            r33 = r25;
          case 1888:
            r25 = void 0;
            if (r7) { block = 1918; continue; }
            step = H.next(r0); if (step) { r28 = step.value; } else { r0 = r28 = void 0; };
            r26 = r0;
            r26 = r26 === r4;
            r25 = void 0;
            r7 = r26;
            if (r26) { block = 1918; continue; }
            r25 = r28;
            r7 = r26;
          case 1918:
            r27[32] = r25;
            if (r7) { block = 1928; continue; }
            H.close(r0, false);
          case 1928:
            r0 = r2.useState;
            r7 = Reflect.apply(r0, r4, [r37]);
            r26 = r7;
            r0 = H.begin(r26);
            r7 = r26;
            step = H.next(r0); if (step) { r25 = step.value; } else { r0 = r25 = void 0; };
            r7 = r0;
            r7 = r7 === r4;
            r28 = void 0;
            if (r7) { block = 1966; continue; }
            r28 = r25;
          case 1966:
            r25 = void 0;
            if (r7) { block = 1996; continue; }
            step = H.next(r0); if (step) { r29 = step.value; } else { r0 = r29 = void 0; };
            r26 = r0;
            r26 = r26 === r4;
            r25 = void 0;
            r7 = r26;
            if (r26) { block = 1996; continue; }
            r25 = r29;
            r7 = r26;
          case 1996:
            r27[33] = r25;
            if (r7) { block = 2006; continue; }
            H.close(r0, false);
          case 2006:
            r7 = r2.useState;
            r0 = "unsupported";
            r7 = Reflect.apply(r7, r4, [r0]);
            r26 = r7;
            r0 = H.begin(r26);
            r7 = r26;
            step = H.next(r0); if (step) { r25 = step.value; } else { r0 = r25 = void 0; };
            r7 = r0;
            r7 = r7 === r4;
            r30 = void 0;
            if (r7) { block = 2048; continue; }
            r30 = r25;
          case 2048:
            r25 = void 0;
            if (r7) { block = 2078; continue; }
            step = H.next(r0); if (step) { r29 = step.value; } else { r0 = r29 = void 0; };
            r26 = r0;
            r26 = r26 === r4;
            r25 = void 0;
            r7 = r26;
            if (r26) { block = 2078; continue; }
            r25 = r29;
            r7 = r26;
          case 2078:
            r27[34] = r25;
            if (r7) { block = 2088; continue; }
            H.close(r0, false);
          case 2088:
            r0 = r2.useState;
            r7 = Reflect.apply(r0, r4, [r6]);
            r26 = r7;
            r0 = H.begin(r26);
            r7 = r26;
            step = H.next(r0); if (step) { r25 = step.value; } else { r0 = r25 = void 0; };
            r7 = r0;
            r7 = r7 === r4;
            r65 = void 0;
            if (r7) { block = 2126; continue; }
            r65 = r25;
          case 2126:
            r27[35] = r65;
            r25 = void 0;
            if (r7) { block = 2160; continue; }
            step = H.next(r0); if (step) { r29 = step.value; } else { r0 = r29 = void 0; };
            r26 = r0;
            r26 = r26 === r4;
            r25 = void 0;
            r7 = r26;
            if (r26) { block = 2160; continue; }
            r25 = r29;
            r7 = r26;
          case 2160:
            r27[36] = r25;
            if (r7) { block = 2170; continue; }
            H.close(r0, false);
          case 2170:
            r25 = r2.useEffect;
            r7 = [];
            r0 = make22870(r27);
            r0 = Reflect.apply(r25, r4, [r0, r7]);
            r0 = r2.useState;
            r7 = Reflect.apply(r0, r4, [r16]);
            r29 = r7;
            r0 = H.begin(r29);
            r7 = r29;
            step = H.next(r0); if (step) { r26 = step.value; } else { r0 = r26 = void 0; };
            r7 = r0;
            r7 = r7 === r4;
            r25 = void 0;
            if (r7) { block = 2228; continue; }
            r25 = r26;
          case 2228:
            r27[37] = r25;
            r26 = void 0;
            if (r7) { block = 2262; continue; }
            step = H.next(r0); if (step) { r32 = step.value; } else { r0 = r32 = void 0; };
            r29 = r0;
            r29 = r29 === r4;
            r26 = void 0;
            r7 = r29;
            if (r29) { block = 2262; continue; }
            r26 = r32;
            r7 = r29;
          case 2262:
            r27[38] = r26;
            if (r7) { block = 2272; continue; }
            H.close(r0, false);
          case 2272:
            r0 = r2.useState;
            r7 = Reflect.apply(r0, r4, [r16]);
            r29 = r7;
            r0 = H.begin(r29);
            r7 = r29;
            step = H.next(r0); if (step) { r26 = step.value; } else { r0 = r26 = void 0; };
            r7 = r0;
            r7 = r7 === r4;
            r56 = void 0;
            if (r7) { block = 2310; continue; }
            r56 = r26;
          case 2310:
            r26 = void 0;
            if (r7) { block = 2340; continue; }
            step = H.next(r0); if (step) { r32 = step.value; } else { r0 = r32 = void 0; };
            r29 = r0;
            r29 = r29 === r4;
            r26 = void 0;
            r7 = r29;
            if (r29) { block = 2340; continue; }
            r26 = r32;
            r7 = r29;
          case 2340:
            r27[39] = r26;
            if (r7) { block = 2350; continue; }
            H.close(r0, false);
          case 2350:
            r0 = r2.useState;
            r7 = Reflect.apply(r0, r4, [r6]);
            r29 = r7;
            r0 = H.begin(r29);
            r7 = r29;
            step = H.next(r0); if (step) { r26 = step.value; } else { r0 = r26 = void 0; };
            r7 = r0;
            r7 = r7 === r4;
            r66 = void 0;
            if (r7) { block = 2388; continue; }
            r66 = r26;
          case 2388:
            r26 = void 0;
            if (r7) { block = 2418; continue; }
            step = H.next(r0); if (step) { r32 = step.value; } else { r0 = r32 = void 0; };
            r29 = r0;
            r29 = r29 === r4;
            r26 = void 0;
            r7 = r29;
            if (r29) { block = 2418; continue; }
            r26 = r32;
            r7 = r29;
          case 2418:
            r27[40] = r26;
            if (r7) { block = 2428; continue; }
            H.close(r0, false);
          case 2428:
            r0 = r2.useRef;
            r0 = Reflect.apply(r0, r4, [r48]);
            r27[41] = r0;
            r0 = r2.useRef;
            r0 = Reflect.apply(r0, r4, [r6]);
            r27[42] = r0;
            r0 = make22871(r27);
            r27[43] = r0;
            r7 = r2.useRef;
            r7 = Reflect.apply(r7, r4, [r0]);
            r27[44] = r7;
            r7.current = r0;
            r29 = Reflect.apply(r0, r4, []);
            r26 = r2.useCallback;
            r7 = [];
            r0 = make22872(r27);
            r0 = Reflect.apply(r26, r4, [r0, r7]);
            r27[45] = r0;
            r26 = r2.useEffect;
            r7 = [];
            r7[0] = r29;
            r7[1] = r0;
            r0 = make22873(r27);
            r0 = Reflect.apply(r26, r4, [r0, r7]);
            r32 = r20.connectionChannel;
            r27[46] = r32;
            r0 = r20.baseUrl;
            r0 = Reflect.apply(r5, r4, [r0]);
            r27[47] = r0;
            r5 = r63[21];
            r5 = Reflect.apply(r64, r4, [r5]);
            r7 = r5.visibleCustomRoutes;
            r5 = r20.customRoutes;
            r26 = Reflect.apply(r7, r4, [r5]);
            r7 = r26.filter;
            r5 = make22874(r4);
            r29 = Reflect.apply(r7, r26, [r5]);
            r27[48] = r29;
            r26 = -1;
            r7 = "custom";
            r5 = r26;
            if (!(r32 === r7)) { block = 2649; continue; }
            r5 = r26;
            if (!r0) { block = 2649; continue; }
            r32 = r29.findIndex;
            r26 = make22875(r27);
            r5 = Reflect.apply(r32, r29, [r26]);
          case 2649:
            r27[49] = r5;
            if (!(r33 == r16)) { block = 2660; continue; }
            r33 = r9;
          case 2660:
            r27[50] = r33;
            r46 = r2.useMemo;
            r32 = [];
            r32[0] = r22;
            r32[1] = r21;
            r32[2] = r19;
            r32[3] = r23;
            r32[4] = r18;
            r32[5] = r14;
            r32[6] = r13;
            r32[7] = r12;
            r32[8] = r3;
            r32[9] = r49;
            r32[10] = r44;
            r26 = r17 == r16;
            r55 = void 0;
            if (r26) { block = 2732; continue; }
            r55 = r17.available;
          case 2732:
            r26 = make22876(r27);
            r32[11] = r55;
            r32[12] = r15;
            r26 = Reflect.apply(r46, r4, [r26, r32]);
            r27[51] = r26;
            r55 = r2.useMemo;
            r46 = [];
            r46[0] = r26;
            r46[1] = r33;
            r32 = make22877(r27);
            r57 = Reflect.apply(r55, r4, [r32, r46]);
            r27[52] = r57;
            r27[53] = r33;
            r46 = r2.useMemo;
            r32 = [];
            r32[0] = r26;
            r32[1] = r33;
            r26 = make22878(r27);
            r26 = Reflect.apply(r46, r4, [r26, r32]);
            r32 = "auto";
            r46 = r37;
            if (r33 === r32) { block = 2873; continue; }
            r46 = r37;
            if (!r26) { block = 2873; continue; }
            r32 = r26.available;
            r46 = r37;
            if (r32) { block = 2873; continue; }
            r32 = {title: null};
            r26 = r26.title;
            r32.title = r26;
            r26 = "devices.network.forcedWaiting";
            r46 = Reflect.apply(r22, r4, [r26, r32]);
          case 2873:
            r26 = r23;
            if (r26) { block = 2882; continue; }
            r26 = r21;
          case 2882:
            if (r26) { block = 2888; continue; }
            r26 = r19;
          case 2888:
            if (r26) { block = 2894; continue; }
            r26 = r18;
          case 2894:
            if (r26) { block = 2900; continue; }
            r26 = r14;
          case 2900:
            if (r26) { block = 2906; continue; }
            r26 = r13;
          case 2906:
            if (r26) { block = 2941; continue; }
            r14 = H.globalValue("Boolean");
            r18 = r17 == r16;
            r13 = void 0;
            if (r18) { block = 2930; continue; }
            r13 = r17.available;
          case 2930:
            if (r13) { block = 2936; continue; }
            r13 = r15;
          case 2936:
            r26 = Reflect.apply(r14, r4, [r13]);
          case 2941:
            if (r26) { block = 2947; continue; }
            r26 = r12;
          case 2947:
            if (r26) { block = 2953; continue; }
            r26 = r3;
          case 2953:
            if (r26) { block = 2965; continue; }
            r3 = r29.length;
            r26 = r3 > r48;
          case 2965:
            r27[54] = r26;
            r13 = r2.useEffect;
            r12 = [];
            r3 = make22879(r27);
            r3 = Reflect.apply(r13, r4, [r3, r12]);
            r3 = r2.useRef;
            r3 = Reflect.apply(r3, r4, [r10]);
            r27[57] = r3;
            r3.current = r10;
            r10 = r42[12];
            r3 = make22880(r27);
            r3 = Reflect.apply(r11, r4, [r10, r3]);
            r3 = make22881(r4);
            r27[58] = r3;
            r3 = make22882(r27);
            r27[59] = r3;
            r3 = make22883(r27);
            r27[60] = r3;
            r3 = r2.useRef;
            r3 = Reflect.apply(r3, r4, [r6]);
            r27[61] = r3;
            r3 = r2.useRef;
            r3 = Reflect.apply(r3, r4, [r16]);
            r27[62] = r3;
            r3 = r2.useRef;
            r3 = Reflect.apply(r3, r4, [r9]);
            r27[63] = r3;
            r6 = r2.useRef;
            r3 = void 0;
            if (!(r9 === r7)) { block = 3110; continue; }
            r3 = r20.customRouteUrl;
          case 3110:
            r3 = Reflect.apply(r6, r4, [r3]);
            r27[64] = r3;
            r6 = r2.useRef;
            r3 = true;
            r3 = Reflect.apply(r6, r4, [r3]);
            r27[65] = r3;
            r7 = r2.useEffect;
            r6 = [];
            r3 = make22884(r27);
            r3 = Reflect.apply(r7, r4, [r3, r6]);
            r7 = r2.useCallback;
            r3 = r42[2];
            r6 = r3.default;
            r3 = make22885(r27);
            r6 = Reflect.apply(r6, r4, [r3]);
            r3 = [];
            r3 = Reflect.apply(r7, r4, [r6, r3]);
            r27[68] = r3;
            r7 = r2.useCallback;
            r6 = [];
            r6[0] = r22;
            r3 = make22886(r27);
            r61 = Reflect.apply(r7, r4, [r3, r6]);
            r7 = r2.useMemo;
            r6 = [];
            r6[0] = r65;
            r6[1] = r25;
            r6[2] = r54;
            r3 = make22887(r27);
            r62 = Reflect.apply(r7, r4, [r3, r6]);
            r3 = r2.useMemo;
            r6 = r20.connectionChannel;
            r2 = [];
            r2[0] = r6;
            r6 = r20.connectionLatencyMs;
            r2[1] = r6;
            r2[2] = r53;
            r2[3] = r22;
            r2[4] = r5;
            r2[5] = r29;
            r2[6] = r0;
            r2[7] = r25;
            r0 = make22888(r27);
            r33 = Reflect.apply(r3, r4, [r0, r2]);
            r18 = r42[7];
            r3 = r18.jsx;
            r19 = r42[4];
            r2 = r19.KeyboardAvoidingView;
            r0 = {style: null, behavior: "height", children: null};
            r21 = r42[17];
            r5 = r21.flex;
            r0.style = r5;
            r7 = r18.jsx;
            r5 = r42[5];
            r6 = r5.default;
            r5 = {title: null, onBack: null, children: null};
            r9 = "devices.action.network";
            r9 = Reflect.apply(r22, r4, [r9]);
            r5.title = r9;
            r5.onBack = r8;
            r10 = r18.jsxs;
            r9 = r19.View;
            r8 = {style: null, children: null};
            r11 = r21.flex;
            r8.style = r11;
            r12 = null;
            if (!r28) { block = 3529; continue; }
            r14 = r18.jsx;
            r13 = r19.View;
            r11 = {style: null, children: null};
            r15 = r21.errorBanner;
            r11.style = r15;
            r23 = r18.jsx;
            r15 = r42[6];
            r17 = r15.default;
            r15 = {style: null, children: null};
            r55 = r21.errorText;
            r32 = [];
            r32[0] = r55;
            r55 = {color: null};
            r58 = r24.error;
            r55.color = r58;
            r32[1] = r55;
            r15.style = r32;
            r15.children = r28;
            r15 = Reflect.apply(r23, r4, [r17, r15]);
            r11.children = r15;
            r12 = Reflect.apply(r14, r4, [r13, r11]);
          case 3529:
            r11 = [];
            r11[0] = r12;
            r14 = r18.jsxs;
            r13 = r19.ScrollView;
            r12 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, keyboardShouldPersistTaps: "handled", children: null};
            r15 = r21.flex;
            r12.style = r15;
            r15 = r21.container;
            r12.contentContainerStyle = r15;
            r28 = r18.jsx;
            r17 = r42[6];
            r23 = r17.default;
            r15 = {style: null, children: null};
            r55 = r21.sectionTitle;
            r32 = [];
            r32[0] = r55;
            r55 = {color: null};
            r58 = r24.text;
            r55.color = r58;
            r32[1] = r55;
            r15.style = r32;
            r32 = "devices.network.chooseTitle";
            r32 = Reflect.apply(r22, r4, [r32]);
            r15.children = r32;
            r23 = Reflect.apply(r28, r4, [r23, r15]);
            r15 = [];
            r15[0] = r23;
            r28 = "denied";
            r23 = null;
            if (!(r30 === r28)) { block = 3795; continue; }
            r32 = r18.jsx;
            r30 = r19.TouchableOpacity;
            r28 = {onPress: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r55 = make22889(r27);
            r28.onPress = r55;
            r60 = "devices.network.lanNeedPermission";
            r55 = Reflect.apply(r22, r4, [r60]);
            r28.accessibilityLabel = r55;
            r59 = r18.jsx;
            r58 = r17.default;
            r55 = {style: null, children: null};
            r68 = r21.addressNote;
            r67 = [];
            r67[0] = r68;
            r68 = {color: null};
            r69 = r24.primary;
            r68.color = r69;
            r67[1] = r68;
            r55.style = r67;
            r60 = Reflect.apply(r22, r4, [r60]);
            r55.children = r60;
            r55 = Reflect.apply(r59, r4, [r58, r55]);
            r28.children = r55;
            r23 = Reflect.apply(r32, r4, [r30, r28]);
          case 3795:
            r15[1] = r23;
            r30 = r18.jsxs;
            r28 = r19.View;
            r23 = {style: null, children: null};
            r55 = r21.card;
            r32 = [];
            r32[0] = r55;
            r55 = {backgroundColor: null};
            r58 = r24.cardBg;
            r55.backgroundColor = r58;
            r32[1] = r55;
            r23.style = r32;
            r55 = r57.map;
            r32 = make22890(r27);
            r55 = Reflect.apply(r55, r57, [r32]);
            r32 = [];
            r32[0] = r55;
            r57 = r29.map;
            r55 = make22891(r27);
            r55 = Reflect.apply(r57, r29, [r55]);
            r32[1] = r55;
            r23.children = r32;
            r23 = Reflect.apply(r30, r4, [r28, r23]);
            r15[2] = r23;
            r23 = null;
            if (!r46) { block = 3976; continue; }
            r32 = r18.jsx;
            r30 = r17.default;
            r28 = {style: null, children: null};
            r57 = r21.addressNote;
            r55 = [];
            r55[0] = r57;
            r57 = {color: null};
            r58 = r24.warn;
            r57.color = r58;
            r55[1] = r57;
            r28.style = r55;
            r28.children = r46;
            r23 = Reflect.apply(r32, r4, [r30, r28]);
          case 3976:
            r15[3] = r23;
            r30 = r18.jsxs;
            r28 = r19.View;
            r23 = {style: null, children: null};
            r32 = r21.sectionHeader;
            r23.style = r32;
            r55 = r18.jsx;
            r46 = r17.default;
            r32 = {style: null, children: null};
            r58 = r21.sectionTitle;
            r57 = [];
            r57[0] = r58;
            r58 = r21.sectionTitleInHeader;
            r57[1] = r58;
            r58 = {color: null};
            r59 = r24.text;
            r58.color = r59;
            r57[2] = r58;
            r32.style = r57;
            r57 = "devices.network.testTitle";
            r57 = Reflect.apply(r22, r4, [r57]);
            r32.children = r57;
            r46 = Reflect.apply(r55, r4, [r46, r32]);
            r32 = [];
            r32[0] = r46;
            r57 = r18.jsx;
            r55 = r19.TouchableOpacity;
            r46 = {onPress: null, disabled: null, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r58 = make22892(r27);
            r46.onPress = r58;
            r58 = r65;
            if (r58) { block = 4135; continue; }
            r58 = !r26;
          case 4135:
            r46.disabled = r58;
            if (r26) { block = 4153; continue; }
            r58 = "devices.network.testNeedsAddress";
            r58 = Reflect.apply(r22, r4, [r58]);
            block = 4162; continue;
          case 4153:
            r59 = "devices.network.testA11y";
            r58 = Reflect.apply(r22, r4, [r59]);
          case 4162:
            r46.accessibilityLabel = r58;
            r60 = r18.jsx;
            r59 = r17.default;
            r58 = r21.linkButton;
            r67 = [];
            r67[0] = r58;
            if (r65) { block = 4203; continue; }
            if (!r26) { block = 4203; continue; }
            r69 = r24.primary;
            block = 4208; continue;
          case 4203:
            r69 = r24.textMuted;
          case 4208:
            r58 = {style: null, children: null};
            r68 = {color: null};
            r68.color = r69;
            r67[1] = r68;
            r58.style = r67;
            if (r65) { block = 4246; continue; }
            r65 = "devices.network.testAction";
            r65 = Reflect.apply(r22, r4, [r65]);
            block = 4255; continue;
          case 4246:
            r67 = "devices.network.testRunning";
            r65 = Reflect.apply(r22, r4, [r67]);
          case 4255:
            r58.children = r65;
            r58 = Reflect.apply(r60, r4, [r59, r58]);
            r46.children = r58;
            r46 = Reflect.apply(r57, r4, [r55, r46]);
            r32[1] = r46;
            r23.children = r32;
            r23 = Reflect.apply(r30, r4, [r28, r23]);
            r15[4] = r23;
            r23 = null;
            if (r26) { block = 4370; continue; }
            r30 = r18.jsx;
            r28 = r17.default;
            r26 = {style: null, children: null};
            r46 = r21.addressNote;
            r32 = [];
            r32[0] = r46;
            r46 = {color: null};
            r55 = r24.textMuted;
            r46.color = r55;
            r32[1] = r46;
            r26.style = r32;
            r32 = "devices.network.testNeedsAddress";
            r32 = Reflect.apply(r22, r4, [r32]);
            r26.children = r32;
            r23 = Reflect.apply(r30, r4, [r28, r26]);
          case 4370:
            r15[5] = r23;
            r23 = null;
            if (!r25) { block = 5163; continue; }
            r28 = r18.jsxs;
            r26 = r19.View;
            r25 = {style: null, children: null};
            r32 = r21.card;
            r30 = [];
            r30[0] = r32;
            r32 = r21.results;
            r30[1] = r32;
            r32 = {backgroundColor: null};
            r46 = r24.cardBg;
            r32.backgroundColor = r46;
            r30[2] = r32;
            r25.style = r30;
            r46 = r18.jsxs;
            r32 = r19.View;
            r30 = {style: null, children: null};
            r55 = r21.resultRow;
            r30.style = r55;
            r58 = r18.jsx;
            r57 = r19.View;
            r55 = {style: null, children: null};
            r59 = r21.resultCopy;
            r55.style = r59;
            r65 = r18.jsx;
            r60 = r17.default;
            r59 = {style: null, children: null};
            r68 = r21.resultName;
            r67 = [];
            r67[0] = r68;
            r68 = {color: null};
            r69 = r24.text;
            r68.color = r69;
            r67[1] = r68;
            r59.style = r67;
            r67 = "devices.network.deviceRow";
            r67 = Reflect.apply(r22, r4, [r67]);
            r59.children = r67;
            r59 = Reflect.apply(r65, r4, [r60, r59]);
            r55.children = r59;
            r57 = Reflect.apply(r58, r4, [r57, r55]);
            r55 = [];
            r55[0] = r57;
            if (r56 === r16) { block = 4733; continue; }
            r59 = r18.jsx;
            r58 = r17.default;
            r57 = {style: null, children: null};
            r65 = r21.resultValue;
            r60 = [];
            r60[0] = r65;
            r65 = {color: null};
            if (r66) { block = 4695; continue; }
            if (r56) { block = 4642; continue; }
            r66 = r24.error;
            block = 4648; continue;
          case 4642:
            r66 = r24.success;
          case 4648:
            r65.color = r66;
            r60[1] = r65;
            r57.style = r60;
            if (r56) { block = 4674; continue; }
            r56 = "devices.network.failed";
            r56 = Reflect.apply(r22, r4, [r56]);
            block = 4683; continue;
          case 4674:
            r66 = "devices.network.reachable";
            r56 = Reflect.apply(r22, r4, [r66]);
          case 4683:
            r57.children = r56;
            r56 = Reflect.apply(r59, r4, [r58, r57]);
            block = 4731; continue;
          case 4695:
            r66 = r24.error;
            r65.color = r66;
            r60[1] = r65;
            r57.style = r60;
            r60 = "devices.status.unpaired";
            r60 = Reflect.apply(r22, r4, [r60]);
            r57.children = r60;
            r56 = Reflect.apply(r59, r4, [r58, r57]);
          case 4731:
            block = 4805; continue;
          case 4733:
            r59 = r18.jsx;
            r58 = r17.default;
            r57 = {style: null, children: null};
            r65 = r21.resultValue;
            r60 = [];
            r60[0] = r65;
            r65 = {color: null};
            r66 = r24.textMuted;
            r65.color = r66;
            r60[1] = r65;
            r57.style = r60;
            r60 = "devices.network.testRunning";
            r60 = Reflect.apply(r22, r4, [r60]);
            r57.children = r60;
            r56 = Reflect.apply(r59, r4, [r58, r57]);
          case 4805:
            r55[1] = r56;
            r30.children = r55;
            r32 = Reflect.apply(r46, r4, [r32, r30]);
            r30 = [];
            r30[0] = r32;
            r32 = null;
            if (!r62) { block = 5111; continue; }
            r56 = r18.jsxs;
            r55 = r19.View;
            r46 = {style: null, children: null};
            r58 = r21.resultRow;
            r57 = [];
            r57[0] = r58;
            r58 = {borderTopColor: null, borderTopWidth: null};
            r59 = r24.border;
            r58.borderTopColor = r59;
            r59 = r19.StyleSheet;
            r59 = r59.hairlineWidth;
            r58.borderTopWidth = r59;
            r57[1] = r58;
            r46.style = r57;
            r59 = r18.jsx;
            r58 = r17.default;
            r57 = {style: null, children: null};
            r65 = r21.resultName;
            r60 = [];
            r60[0] = r65;
            r65 = {color: null};
            r66 = r24.text;
            r65.color = r66;
            r60[1] = r65;
            r57.style = r60;
            r60 = "devices.network.fastestRoute";
            r60 = Reflect.apply(r22, r4, [r60]);
            r57.children = r60;
            r58 = Reflect.apply(r59, r4, [r58, r57]);
            r57 = [];
            r57[0] = r58;
            r60 = r18.jsxs;
            r59 = r17.default;
            r58 = {style: null, children: null};
            r66 = r21.resultValue;
            r65 = [];
            r65[0] = r66;
            r66 = {color: null};
            r67 = r24.success;
            r66.color = r67;
            r65[1] = r66;
            r58.style = r65;
            r65 = Reflect.apply(r61, r4, [r62]);
            r61 = [];
            r61[0] = r65;
            r65 = " · ";
            r61[1] = r65;
            r63 = r63[26];
            r63 = Reflect.apply(r64, r4, [r63]);
            r63 = r63.formatLatencyMs;
            r62 = r62.latencyMs;
            r62 = Reflect.apply(r63, r4, [r62]);
            r61[2] = r62;
            r58.children = r61;
            r58 = Reflect.apply(r60, r4, [r59, r58]);
            r57[1] = r58;
            r46.children = r57;
            r32 = Reflect.apply(r56, r4, [r55, r46]);
          case 5111:
            r30[1] = r32;
            r46 = r54.map;
            r32 = make22893(r27);
            r32 = Reflect.apply(r46, r54, [r32]);
            r30[2] = r32;
            r46 = r29.map;
            r32 = make22894(r27);
            r32 = Reflect.apply(r46, r29, [r32]);
            r30[3] = r32;
            r25.children = r30;
            r23 = Reflect.apply(r28, r4, [r26, r25]);
          case 5163:
            r15[6] = r23;
            r26 = r18.jsx;
            r25 = r17.default;
            r23 = {style: null, children: null};
            r30 = r21.sectionTitle;
            r28 = [];
            r28[0] = r30;
            r30 = r21.currentAddressTitle;
            r28[1] = r30;
            r30 = {color: null};
            r32 = r24.text;
            r30.color = r32;
            r28[2] = r30;
            r23.style = r28;
            r28 = "devices.network.currentAddress";
            r28 = Reflect.apply(r22, r4, [r28]);
            r23.children = r28;
            r23 = Reflect.apply(r26, r4, [r25, r23]);
            r15[7] = r23;
            r25 = r18.jsxs;
            r23 = r19.View;
            r19 = {style: null, children: null};
            r28 = r21.detailsCard;
            r26 = [];
            r26[0] = r28;
            r28 = {backgroundColor: null, borderColor: null};
            r30 = r24.cardBg;
            r28.backgroundColor = r30;
            r30 = r24.border;
            r28.borderColor = r30;
            r26[1] = r28;
            r19.style = r26;
            r28 = null;
            if (!r33) { block = 5413; continue; }
            r32 = r18.jsx;
            r30 = r17.default;
            r26 = {style: null, children: null};
            r54 = r21.detailsText;
            r46 = [];
            r46[0] = r54;
            r54 = r21.inUseText;
            r46[1] = r54;
            r54 = {color: null};
            r55 = r24.text;
            r54.color = r55;
            r46[2] = r54;
            r26.style = r46;
            r46 = {channel: null};
            r46.channel = r33;
            r33 = "devices.network.inUseLine";
            r33 = Reflect.apply(r22, r4, [r33, r46]);
            r26.children = r33;
            r28 = Reflect.apply(r32, r4, [r30, r26]);
          case 5413:
            r26 = [];
            r26[0] = r28;
            r32 = r18.jsxs;
            r30 = r17.default;
            r28 = {style: null, children: null};
            r46 = r21.detailsText;
            r33 = [];
            r33[0] = r46;
            r46 = {color: null};
            r54 = r24.textSecondary;
            r46.color = r54;
            r33[1] = r46;
            r28.style = r33;
            r33 = H.globalValue("HermesInternal");
            r33 = r33.concat;
            r46 = "devices.channel.";
            r33 = Reflect.apply(r33, r46, [r52]);
            r33 = Reflect.apply(r22, r4, [r33]);
            r52 = [];
            r52[0] = r33;
            r33 = "：";
            r52[1] = r33;
            if (r53) { block = 5531; continue; }
            r54 = "devices.network.missing";
            r53 = Reflect.apply(r22, r4, [r54]);
          case 5531:
            r52[2] = r53;
            r28.children = r52;
            r28 = Reflect.apply(r32, r4, [r30, r28]);
            r26[1] = r28;
            r32 = r18.jsx;
            r30 = r17.default;
            r28 = {style: null, children: null};
            r53 = r21.detailsText;
            r52 = [];
            r52[0] = r53;
            r53 = {color: null};
            r54 = r24.textSecondary;
            r53.color = r54;
            r52[1] = r53;
            r28.style = r52;
            if (r50) { block = 5614; continue; }
            r52 = "devices.network.missing";
            r50 = Reflect.apply(r22, r4, [r52]);
          case 5614:
            r52 = {address: null};
            r52.address = r50;
            r50 = "devices.network.ipv6Row";
            r50 = Reflect.apply(r22, r4, [r50, r52]);
            r28.children = r50;
            r28 = Reflect.apply(r32, r4, [r30, r28]);
            r26[2] = r28;
            r32 = r18.jsxs;
            r30 = r17.default;
            r28 = {style: null, children: null};
            r52 = r21.detailsText;
            r50 = [];
            r50[0] = r52;
            r52 = {color: null};
            r53 = r24.textSecondary;
            r52.color = r53;
            r50[1] = r52;
            r28.style = r50;
            r50 = "devices.channel.direct";
            r52 = Reflect.apply(r22, r4, [r50]);
            r50 = [];
            r50[0] = r52;
            r50[1] = r33;
            if (r51) { block = 5734; continue; }
            r52 = "devices.network.missing";
            r51 = Reflect.apply(r22, r4, [r52]);
          case 5734:
            r50[2] = r51;
            r28.children = r50;
            r28 = Reflect.apply(r32, r4, [r30, r28]);
            r26[3] = r28;
            r32 = r18.jsx;
            r30 = r17.default;
            r28 = {style: null, children: null};
            r51 = r21.detailsText;
            r50 = [];
            r50[0] = r51;
            r51 = {color: null};
            r52 = r24.textSecondary;
            r51.color = r52;
            r50[1] = r51;
            r28.style = r50;
            if (r39) { block = 5817; continue; }
            r50 = "devices.network.missing";
            r39 = Reflect.apply(r22, r4, [r50]);
          case 5817:
            r50 = {address: null};
            r50.address = r39;
            r39 = "devices.network.tcpRow";
            r39 = Reflect.apply(r22, r4, [r39, r50]);
            r28.children = r39;
            r28 = Reflect.apply(r32, r4, [r30, r28]);
            r26[4] = r28;
            r32 = r18.jsxs;
            r30 = r17.default;
            r28 = {style: null, children: null};
            r50 = r21.detailsText;
            r39 = [];
            r39[0] = r50;
            r50 = {color: null};
            r51 = r24.textSecondary;
            r50.color = r51;
            r39[1] = r50;
            r28.style = r39;
            r39 = "devices.channel.p2p";
            r50 = Reflect.apply(r22, r4, [r39]);
            r39 = [];
            r39[0] = r50;
            r39[1] = r33;
            if (r40) { block = 6118; continue; }
            r40 = "punching";
            if (r49 === r40) { block = 6011; continue; }
            r40 = "blocked";
            if (r49 === r40) { block = 6000; continue; }
            r40 = "waiting";
            if (r49 === r40) { block = 5989; continue; }
            r40 = "noModule";
            if (r43 === r40) { block = 5978; continue; }
            r40 = "devices.p2p.unverified";
            r40 = Reflect.apply(r22, r4, [r40]);
            block = 5987; continue;
          case 5978:
            r43 = "devices.network.p2pUnavailable";
            r40 = Reflect.apply(r22, r4, [r43]);
          case 5987:
            block = 5998; continue;
          case 5989:
            r43 = "devices.p2p.waiting";
            r40 = Reflect.apply(r22, r4, [r43]);
          case 5998:
            block = 6009; continue;
          case 6000:
            r43 = "devices.p2p.blocked";
            r40 = Reflect.apply(r22, r4, [r43]);
          case 6009:
            block = 6116; continue;
          case 6011:
            r43 = "devices.p2p.punching";
            if (!r44) { block = 6022; continue; }
            r43 = "devices.p2p.stalled";
          case 6022:
            r49 = Reflect.apply(r22, r4, [r43]);
            r44 = r37;
            if (!r45) { block = 6099; continue; }
            r50 = r45.replace;
            r43 = new RegExp("^http:\\/\\/", "");
            r51 = Reflect.apply(r50, r45, [r43, r37]);
            r50 = r51.slice;
            r43 = 18;
            r52 = Reflect.apply(r50, r51, [r48, r43]);
            r43 = H.globalValue("HermesInternal");
            r51 = r43.concat;
            r50 = "…";
            r43 = " · ";
            r44 = Reflect.apply(r51, r43, [r52, r50]);
          case 6099:
            r43 = H.globalValue("HermesInternal");
            r43 = r43.concat;
            r40 = Reflect.apply(r43, r37, [r49, r44]);
          case 6116:
            block = 6190; continue;
          case 6118:
            r44 = r45.replace;
            r43 = new RegExp("^http:\\/\\/", "");
            r45 = Reflect.apply(r44, r45, [r43, r37]);
            r44 = r45.slice;
            r43 = 18;
            r49 = Reflect.apply(r44, r45, [r48, r43]);
            r43 = "devices.p2p.open";
            r45 = Reflect.apply(r22, r4, [r43]);
            r43 = H.globalValue("HermesInternal");
            r44 = r43.concat;
            r43 = "… · ";
            r40 = Reflect.apply(r44, r37, [r49, r43, r45]);
          case 6190:
            r39[2] = r40;
            r28.children = r39;
            r28 = Reflect.apply(r32, r4, [r30, r28]);
            r26[5] = r28;
            r32 = r18.jsxs;
            r30 = r17.default;
            r28 = {style: null, children: null};
            r40 = r21.detailsText;
            r39 = [];
            r39[0] = r40;
            r40 = {color: null};
            r43 = r24.textSecondary;
            r40.color = r43;
            r39[1] = r40;
            r28.style = r39;
            r39 = "devices.channel.tunnel";
            r40 = Reflect.apply(r22, r4, [r39]);
            r39 = [];
            r39[0] = r40;
            r39[1] = r33;
            r40 = r20.tailcat;
            if (r40) { block = 6367; continue; }
            r40 = r20.tunnelNote;
            r43 = "devices.network.missing";
            r49 = Reflect.apply(r22, r4, [r43]);
            if (r40) { block = 6314; continue; }
            r40 = r49;
            block = 6362; continue;
          case 6314:
            r44 = r42[10];
            r43 = r20.tunnelNote;
            r43 = r44[r43];
            if (r43) { block = 6335; continue; }
            r43 = "devices.tunnel.requestFailed";
          case 6335:
            r45 = Reflect.apply(r22, r4, [r43]);
            r43 = H.globalValue("HermesInternal");
            r44 = r43.concat;
            r43 = " · ";
            r40 = Reflect.apply(r44, r37, [r49, r43, r45]);
          case 6362:
            block = 6575; continue;
          case 6367:
            r43 = r20.tailcat;
            r45 = r43.address;
            r44 = r45.slice;
            r43 = 14;
            r45 = Reflect.apply(r44, r45, [r48, r43]);
            r43 = r20.tunnelNote;
            r44 = r37;
            if (!r43) { block = 6451; continue; }
            r43 = r42[10];
            r42 = r20.tunnelNote;
            r42 = r43[r42];
            if (r42) { block = 6426; continue; }
            r42 = "devices.tunnel.requestFailed";
          case 6426:
            r48 = Reflect.apply(r22, r4, [r42]);
            r42 = H.globalValue("HermesInternal");
            r43 = r42.concat;
            r42 = " · ";
            r44 = Reflect.apply(r43, r42, [r48]);
          case 6451:
            r42 = "unknown";
            r43 = r37;
            if (r47 === r42) { block = 6542; continue; }
            r42 = H.globalValue("HermesInternal");
            r42 = r42.concat;
            r42 = Reflect.apply(r42, r46, [r47]);
            r47 = Reflect.apply(r22, r4, [r42]);
            r42 = r41.relay;
            r46 = r37;
            if (!r42) { block = 6521; continue; }
            r48 = r41.relay;
            r41 = H.globalValue("HermesInternal");
            r42 = r41.concat;
            r41 = " · ";
            r46 = Reflect.apply(r42, r41, [r48]);
          case 6521:
            r41 = H.globalValue("HermesInternal");
            r42 = r41.concat;
            r41 = " · ";
            r43 = Reflect.apply(r42, r41, [r47, r46]);
          case 6542:
            r41 = H.globalValue("HermesInternal");
            r42 = r41.concat;
            r72 = "…";
            r74 = r37;
            r73 = r45;
            r71 = r44;
            r70 = r43;
            r40 = Reflect.apply(r42, r74, [r73, r72, r71, r70]);
          case 6575:
            r39[2] = r40;
            r28.children = r39;
            r28 = Reflect.apply(r32, r4, [r30, r28]);
            r26[6] = r28;
            r32 = r18.jsx;
            r30 = r17.default;
            r28 = {style: null, children: null};
            r40 = r21.detailsText;
            r39 = [];
            r39[0] = r40;
            r40 = {color: null};
            r41 = r24.textSecondary;
            r40.color = r41;
            r39[1] = r40;
            r28.style = r39;
            if (r35) { block = 6658; continue; }
            r39 = "devices.network.missing";
            r35 = Reflect.apply(r22, r4, [r39]);
          case 6658:
            r39 = {address: null};
            r39.address = r35;
            r35 = "devices.network.relayRow";
            r35 = Reflect.apply(r22, r4, [r35, r39]);
            r28.children = r35;
            r28 = Reflect.apply(r32, r4, [r30, r28]);
            r26[7] = r28;
            r30 = r31.length;
            r28 = null;
            if (!r30) { block = 6774; continue; }
            r35 = r18.jsx;
            r32 = r17.default;
            r30 = {style: null, children: null};
            r40 = r21.detailsText;
            r39 = [];
            r39[0] = r40;
            r40 = {color: null};
            r41 = r24.textMuted;
            r40.color = r41;
            r39[1] = r40;
            r30.style = r39;
            r39 = "devices.network.relayOthers";
            r39 = Reflect.apply(r22, r4, [r39]);
            r30.children = r39;
            r28 = Reflect.apply(r35, r4, [r32, r30]);
          case 6774:
            r26[8] = r28;
            r30 = r31.map;
            r28 = make22895(r27);
            r28 = Reflect.apply(r30, r31, [r28]);
            r26[9] = r28;
            r31 = r18.jsxs;
            r30 = r17.default;
            r28 = {style: null, children: null};
            r35 = r21.detailsText;
            r32 = [];
            r32[0] = r35;
            r35 = {color: null};
            r39 = r24.textSecondary;
            r35.color = r39;
            r32[1] = r35;
            r28.style = r32;
            r32 = "devices.channel.cloudflare";
            r35 = Reflect.apply(r22, r4, [r32]);
            r32 = [];
            r32[0] = r35;
            r32[1] = r33;
            r35 = r38 == r16;
            if (r36) { block = 6934; continue; }
            r33 = void 0;
            if (r35) { block = 6888; continue; }
            r33 = r38.error;
          case 6888:
            r39 = "devices.network.missing";
            r42 = Reflect.apply(r22, r4, [r39]);
            if (r33) { block = 6905; continue; }
            r33 = r42;
            block = 6932; continue;
          case 6905:
            r41 = r38.error;
            r39 = H.globalValue("HermesInternal");
            r40 = r39.concat;
            r39 = " · ";
            r33 = Reflect.apply(r40, r37, [r42, r39, r41]);
          case 6932:
            block = 6992; continue;
          case 6934:
            r39 = void 0;
            if (r35) { block = 6944; continue; }
            r39 = r38.error;
          case 6944:
            r35 = r37;
            if (!r39) { block = 6975; continue; }
            r40 = r38.error;
            r38 = H.globalValue("HermesInternal");
            r39 = r38.concat;
            r38 = " · ";
            r35 = Reflect.apply(r39, r38, [r40]);
          case 6975:
            r34 = H.globalValue("HermesInternal");
            r34 = r34.concat;
            r33 = Reflect.apply(r34, r37, [r36, r35]);
          case 6992:
            r32[2] = r33;
            r28.children = r32;
            r28 = Reflect.apply(r31, r4, [r30, r28]);
            r26[10] = r28;
            r28 = r29.map;
            r27 = make22896(r27);
            r27 = Reflect.apply(r28, r29, [r27]);
            r26[11] = r27;
            r19.children = r26;
            r19 = Reflect.apply(r25, r4, [r23, r19]);
            r15[8] = r19;
            r19 = r20.hostMissingCount;
            r16 = null;
            if (!r19) { block = 7143; continue; }
            r19 = r18.jsx;
            r18 = r17.default;
            r17 = {style: null, children: null};
            r23 = r21.detailsText;
            r21 = [];
            r21[0] = r23;
            r23 = {color: null};
            r24 = r24.textMuted;
            r23.color = r24;
            r21[1] = r23;
            r17.style = r21;
            r21 = {count: null};
            r20 = r20.hostMissingCount;
            r21.count = r20;
            r20 = "devices.host.missing";
            r20 = Reflect.apply(r22, r4, [r20, r21]);
            r17.children = r20;
            r16 = Reflect.apply(r19, r4, [r18, r17]);
          case 7143:
            r15[9] = r16;
            r12.children = r15;
            r12 = Reflect.apply(r14, r4, [r13, r12]);
            r11[1] = r12;
            r8.children = r11;
            r8 = Reflect.apply(r10, r4, [r9, r8]);
            r5.children = r8;
            r5 = Reflect.apply(r7, r4, [r6, r5]);
            r0.children = r5;
            r0 = Reflect.apply(r3, r4, [r2, r0]);
            return r0;
            r0 = caught;
            H.close(r1, true);
            throw r0;
        }
      }
    }, env);
  }

  // F22856
  function make22856(env) {
    return H.capture(function fn22856() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = H.scope(env);
      r1 = null;
      r2[0] = r1;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r5 = r3[9];
      r0 = void 0;
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.isAppActive;
      r5 = Reflect.apply(r5, r0, []);
      if (r5) {
        r5 = env;
        r6 = r5[2];
        if (r6) {
          r7 = r5[1];
          r6 = r7.current;
          r6 = Reflect.apply(r6, r7, []);
          r6 = r2[0];
          if (!(!(r6 === r1))) {
            r6 = globalThis;
            r7 = H.globalValue("setInterval");
            r6 = r5[0];
            r5 = make36576(r5);
            r5 = Reflect.apply(r7, r0, [r5, r6]);
            r2[0] = r5;
          }
        }
      }
      r6 = make31818(r2);
      r5 = r3[9];
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.onAppLeave;
      r5 = Reflect.apply(r5, r0, [r6]);
      r2[1] = r5;
      r3 = r3[9];
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.onAppResume;
      r3 = make31819(r2);
      r3 = Reflect.apply(r4, r0, [r3]);
      r2[2] = r3;
      r2 = make31820(r2);
      return r2;
    }, env);
  }

  // F22857 · runTest
  function make22857(env) {
    return H.capture(function runTest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[56];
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

  // F22858 · _runTest
  function make22858(env) {
    return H.capture(function _runTest() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make31821(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[56] = r2;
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

  // F22859 · flushChoice
  function make22859(env) {
    return H.capture(function flushChoice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[67];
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

  // F22860 · _flushChoice
  function make22860(env) {
    return H.capture(function _flushChoice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = env.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make31822(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[67] = r2;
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

  // F22861
  function make22861(env) {
    return H.capture(function fn22861() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r8 = env;
      r7 = globalThis;
      r5 = H.globalValue("JSON");
      r4 = r5.stringify;
      r6 = r8[4];
      r9 = r6.channelMode;
      r3 = [];
      r3[0] = r9;
      r9 = r6.connectionChannel;
      r3[1] = r9;
      r9 = r6.connectionLatencyMs;
      r3[2] = r9;
      r9 = r6.baseUrl;
      r3[3] = r9;
      r9 = r6.lanBaseUrl;
      r3[4] = r9;
      r10 = r6.lanCandidates;
      r1 = null;
      r2 = r10 == r1;
      r0 = void 0;
      r9 = void 0;
      if (!(r2)) {
        r9 = r10[0];
      }
      r3[5] = r9;
      r9 = r6.lanManualBaseUrl;
      r3[6] = r9;
      r9 = r6.relayBaseUrl;
      r3[7] = r9;
      r9 = env.p;
      r11 = r9[0];
      r9 = r9[1];
      r10 = r9[14];
      r10 = Reflect.apply(r11, r0, [r10]);
      r10 = r10.relayAddressesOf;
      r13 = Reflect.apply(r10, r0, [r6]);
      r12 = r13.join;
      r10 = " ";
      r12 = Reflect.apply(r12, r13, [r10]);
      r3[8] = r12;
      r9 = r9[14];
      r9 = Reflect.apply(r11, r0, [r9]);
      r9 = r9.relayAddressesOf;
      r11 = Reflect.apply(r9, r0, [r6]);
      r9 = r11.map;
      r8 = make31825(r8);
      r9 = Reflect.apply(r9, r11, [r8]);
      r8 = r9.join;
      r8 = Reflect.apply(r8, r9, [r10]);
      r3[9] = r8;
      r8 = r6.relayHoldAddress;
      r3[10] = r8;
      r8 = r6.relayHoldUntil;
      r3[11] = r8;
      r8 = r6.ipv6BaseUrl;
      r3[12] = r8;
      r9 = r6.ipv6Candidates;
      r2 = r9 == r1;
      r8 = void 0;
      if (!(r2)) {
        r8 = r9[0];
      }
      r3[13] = r8;
      r8 = r6.tunnelBaseUrl;
      r3[14] = r8;
      r8 = r6.tunnelNote;
      r3[15] = r8;
      r9 = r6.tailcat;
      r2 = r9 == r1;
      r8 = void 0;
      if (!(r2)) {
        r8 = r9.address;
      }
      r3[16] = r8;
      r8 = r6.p2pBaseUrl;
      r3[17] = r8;
      r8 = r6.p2pNote;
      r3[18] = r8;
      r9 = r6.p2p;
      r2 = r9 == r1;
      r8 = void 0;
      if (!(r2)) {
        r8 = r9.peerKey;
      }
      r3[19] = r8;
      r9 = r6.p2p;
      r2 = r9 == r1;
      r8 = void 0;
      if (!(r2)) {
        r8 = r9.port;
      }
      r3[20] = r8;
      r9 = r6.hostP2P;
      r2 = r9 == r1;
      r8 = void 0;
      if (!(r2)) {
        r8 = r9.available;
      }
      r3[21] = r8;
      r9 = r6.hostP2P;
      r2 = r9 == r1;
      r8 = void 0;
      if (!(r2)) {
        r8 = r9.enabled;
      }
      r3[22] = r8;
      r9 = r6.hostP2P;
      r2 = r9 == r1;
      r8 = void 0;
      if (!(r2)) {
        r8 = r9.ready;
      }
      r3[23] = r8;
      r9 = r6.hostP2P;
      r2 = r9 == r1;
      r8 = void 0;
      if (!(r2)) {
        r8 = r9.started;
      }
      r3[24] = r8;
      r9 = r6.hostP2P;
      r2 = r9 == r1;
      r8 = void 0;
      if (!(r2)) {
        r8 = r9.path;
      }
      r3[25] = r8;
      r9 = r6.hostP2P;
      r2 = r9 == r1;
      r8 = void 0;
      if (!(r2)) {
        r9 = r9.candidates;
        r2 = r9 == r1;
        r8 = void 0;
        if (!(r2)) {
          r8 = r9.length;
        }
      }
      r3[26] = r8;
      r8 = r6.cloudflareBaseUrl;
      r3[27] = r8;
      r9 = r6.hostCloudflare;
      r2 = r9 == r1;
      r8 = void 0;
      if (!(r2)) {
        r8 = r9.enabled;
      }
      r3[28] = r8;
      r9 = r6.hostCloudflare;
      r2 = r9 == r1;
      r8 = void 0;
      if (!(r2)) {
        r8 = r9.running;
      }
      r3[29] = r8;
      r9 = r6.hostCloudflare;
      r2 = r9 == r1;
      r8 = void 0;
      if (!(r2)) {
        r8 = r9.error;
      }
      r3[30] = r8;
      r9 = r6.hostCloudflare;
      r1 = r9 == r1;
      r8 = void 0;
      if (!(r1)) {
        r8 = r9.url;
      }
      r3[31] = r8;
      r8 = r6.hostMissingCount;
      r3[32] = r8;
      r8 = r6.connectedRelayUrl;
      r3[33] = r8;
      r8 = r6.relayConfiguredUrls;
      r3[34] = r8;
      r8 = r6.tcpTarget;
      r3[35] = r8;
      r8 = r6.tcpBaseUrl;
      r3[36] = r8;
      r8 = H.globalValue("JSON");
      r7 = r8.stringify;
      r6 = r6.customRoutes;
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[37] = r6;
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F22862
  function make22862(env) {
    return H.capture(function fn22862() {
      const value = env[6];
      const value2 = env[5];
      const value3 = value2();
      value.current = value3;
      return void 0;
    }, env);
  }

  // F22863
  function make22863(env) {
    return H.capture(function fn22863() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[5];
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, []);
      r2 = r1[6];
      r4 = r2.current;
      if (!(r3 === r4)) {
        r2.current = r3;
        r2 = r1[7];
        r1 = make31826(r0);
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F22864
  function make22864(env) {
    return H.capture(function fn22864() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[10];
      r0 = void 0;
      r3 = {route: "unknown"};
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r2[9];
      if (!(r4)) {
        return r0;
      }
      r2 = H.scope(env);
      r1 = true;
      r2[0] = r1;
      r3 = env.p;
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[15];
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.tunnelPathState;
      r5 = Reflect.apply(r3, r0, [r4]);
      r4 = r5.then;
      r3 = make31827(r2);
      r3 = Reflect.apply(r4, r5, [r3]);
      r2 = make31828(r2);
      return r2;
    }, env);
  }

  // F22865
  function make22865(env) {
    return H.capture(function fn22865() {
      const get_p = env.p;
      const value = get_p[9];
      const get_filter = value.filter;
      const value2 = make31829(env);
      return Reflect.apply(get_filter, value, [value2]);
    }, env);
  }

  // F22866
  function make22866(env) {
    return H.capture(function fn22866(arg1) {
      const value = env[14];
      return arg1 !== value;
    }, env);
  }

  // F22867
  function make22867(env) {
    return H.capture(function fn22867(arg1) {
      const value = {url: null, waiting: null};
      value.url = arg1;
      const value2 = env[0];
      const get_isRelayAddressWaiting = value2.isRelayAddressWaiting;
      const value3 = Reflect.apply(get_isRelayAddressWaiting, value2, [arg1]);
      value.waiting = value3;
      return value;
    }, env);
  }

  // F22868
  function make22868(env) {
    return H.capture(function fn22868() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r4 = r5[22];
      r10 = r4;
      if (!(r10)) {
        r10 = "";
      }
      r6 = r5[4];
      r6 = r6.p2p;
      r2 = null;
      r3 = r6 == r2;
      r1 = void 0;
      r9 = void 0;
      if (!(r3)) {
        r9 = r6.port;
      }
      if (!(!(r9 == r2))) {
        r9 = "";
      }
      r6 = globalThis;
      r6 = H.globalValue("HermesInternal");
      r8 = r6.concat;
      r7 = "|";
      r6 = "";
      r8 = Reflect.apply(r8, r6, [r10, r7, r9]);
      r7 = r5[30];
      r9 = r7.current;
      if (!(r9 === r8)) {
        r7.current = r8;
        r7 = r5[29];
        r0 = 0;
        r7.current = r0;
        r7 = r5[28];
        r3 = false;
        r7 = Reflect.apply(r7, r1, [r3]);
      }
      if (!(r4)) {
        r4 = r5[29];
        r0 = 0;
        r4.current = r0;
        r4 = r5[28];
        r3 = false;
        r4 = Reflect.apply(r4, r1, [r3]);
        r4 = r5[25];
        r4 = Reflect.apply(r4, r1, [r6]);
        r6 = r5[24];
        r4 = r5[20];
        r2 = r4 == r2;
        r7 = void 0;
        if (!(r2)) {
          r7 = r4.available;
        }
        r4 = "none";
        if (r7) {
          r4 = "waiting";
        }
        r4 = Reflect.apply(r6, r1, [r4]);
        return r1;
      }
      r4 = H.scope(env);
      r2 = true;
      r4[0] = r2;
      r2 = false;
      r4[1] = r2;
      r6 = H.scope(r4);
      r6[0] = r1;
      r7 = env.p;
      r7 = r7[2];
      r8 = r7.default;
      r7 = make36579(r6);
      r7 = Reflect.apply(r8, r1, [r7]);
      r6[0] = r7;
      r6 = make36580(r6);
      r4[2] = r6;
      r6 = Reflect.apply(r6, r1, []);
      r6 = r5[31];
      r5 = make31830(r4);
      r6.current = r5;
      r4 = make31831(r4);
      return r4;
    }, env);
  }

  // F22869
  function make22869(env) {
    return H.capture(function fn22869() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[31];
      r1 = r2.current;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22870
  function make22870(env) {
    return H.capture(function fn22870() {
      const scope = H.scope(env);
      scope[0] = true;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[20];
      const value4 = value(value3);
      const value5 = value2[19];
      const get_paths = value2.paths;
      const value6 = value4(value5, get_paths);
      const get_then = value6.then;
      const value7 = make36581(void 0);
      const value8 = Reflect.apply(get_then, value6, [value7]);
      const get_then2 = value8.then;
      const value9 = make36582(scope);
      const value10 = Reflect.apply(get_then2, value8, [value9]);
      const get_catch = value10.catch;
      const value11 = make36583(void 0);
      Reflect.apply(get_catch, value10, [value11]);
      const value12 = value2[9];
      const value13 = value(value12);
      const get_onAppResume = value13.onAppResume;
      const fn_refresh = make31832(scope);
      const value14 = get_onAppResume(fn_refresh);
      scope[1] = value14;
      return make31833(scope);
    }, env);
  }

  // F22871 · routeTestSignature
  function make22871(env) {
    return H.capture(function routeTestSignature() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = globalThis;
      r4 = H.globalValue("JSON");
      r3 = r4.stringify;
      r2 = env;
      r6 = r2[4];
      r5 = r6.instanceId;
      r2 = [];
      r2[0] = r5;
      r5 = r6.lanBaseUrl;
      r2[1] = r5;
      r8 = r6.lanCandidates;
      r0 = null;
      r1 = r8 == r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r8[0];
      }
      r2[2] = r7;
      r7 = r6.lanManualBaseUrl;
      r2[3] = r7;
      r7 = r6.ipv6BaseUrl;
      r2[4] = r7;
      r8 = r6.ipv6Candidates;
      r1 = r8 == r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r8[0];
      }
      r2[5] = r7;
      r7 = r6.relayBaseUrl;
      r2[6] = r7;
      r7 = r6.relayConfiguredUrls;
      r2[7] = r7;
      r7 = r6.connectedRelayUrl;
      r2[8] = r7;
      r7 = r6.tcpTarget;
      r2[9] = r7;
      r7 = r6.tunnelBaseUrl;
      r2[10] = r7;
      r7 = r6.p2pBaseUrl;
      r2[11] = r7;
      r6 = r6.p2p;
      r0 = r6 == r0;
      r5 = void 0;
      if (!(r0)) {
        r5 = r6.peerKey;
      }
      r2[12] = r5;
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F22872
  function make22872(env) {
    return H.capture(function fn22872() {
      const value = env[41];
      const get_current = value.current;
      const value2 = get_current + 1;
      value.current = value2;
      const value3 = env[42];
      value3.current = false;
      const value4 = env[36];
      value4(false);
      const value5 = env[38];
      value5(null);
      const value6 = env[39];
      value6(null);
      const value7 = env[40];
      value7(false);
      return void 0;
    }, env);
  }

  // F22873
  function make22873(env) {
    return H.capture(function fn22873() {
      const value = env[45];
      value();
      return make31834(env);
    }, env);
  }

  // F22874
  function make22874(env) {
    return H.capture(function fn22874(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r1 = r2;
      if (r1) {
        r3 = r2.url;
        r1 = typeof r3 === "string";
      }
      if (r1) {
        r3 = r2.url;
        r2 = r3.trim;
        r1 = Reflect.apply(r2, r3, []);
      }
      return r1;
    }, env);
  }

  // F22875
  function make22875(env) {
    return H.capture(function fn22875(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r2 = r5.url;
      r7 = "";
      r4 = r7;
      if (!(!(typeof r2 === "string"))) {
        r3 = r5.url;
        r2 = r3.trim;
        r6 = Reflect.apply(r2, r3, []);
        r3 = r6.replace;
        r2 = new RegExp("\\/+$", "");
        r4 = Reflect.apply(r3, r6, [r2, r7]);
      }
      r2 = env;
      r3 = r2[47];
      r0 = r4 === r3;
      if (!(r0)) {
        r4 = env.p;
        r6 = r4[0];
        r4 = r4[1];
        r4 = r4[22];
        r1 = void 0;
        r4 = Reflect.apply(r6, r1, [r4]);
        r4 = r4.customRouteDialBase;
        r2 = r2[4];
        r2 = r2.instanceId;
        r2 = Reflect.apply(r4, r1, [r5, r2]);
        r0 = r2 === r3;
      }
      return r0;
    }, env);
  }

  // F22876
  function make22876(env) {
    return H.capture(function fn22876() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = {mode: "auto", title: null, summary: null, available: true};
            r6 = r4[3];
            r2 = "devices.network.autoTitle";
            r0 = void 0;
            r2 = Reflect.apply(r6, r0, [r2]);
            r3.title = r2;
            r2 = "devices.network.autoSummary";
            r2 = Reflect.apply(r6, r0, [r2]);
            r3.summary = r2;
            r2 = [];
            r2[0] = r3;
            r3 = {mode: "lan", title: null, summary: null, available: null};
            r5 = "devices.network.lanTitleLan";
            r5 = Reflect.apply(r6, r0, [r5]);
            r3.title = r5;
            r5 = "devices.network.lanSummaryLan";
            r5 = Reflect.apply(r6, r0, [r5]);
            r3.summary = r5;
            r5 = r4[12];
            r3.available = r5;
            r2[1] = r3;
            r3 = {mode: "ipv6", title: null, summary: null, available: null};
            r5 = "devices.network.ipv6Title";
            r5 = Reflect.apply(r6, r0, [r5]);
            r3.title = r5;
            r5 = "devices.network.ipv6Summary";
            r5 = Reflect.apply(r6, r0, [r5]);
            r3.summary = r5;
            r5 = r4[18];
            r3.available = r5;
            r2[2] = r3;
            r3 = {mode: "direct", title: null, summary: null, available: null};
            r5 = "devices.network.directTitle";
            r5 = Reflect.apply(r6, r0, [r5]);
            r3.title = r5;
            r5 = "devices.network.directSummary";
            r5 = Reflect.apply(r6, r0, [r5]);
            r3.summary = r5;
            r5 = r4[13];
            r3.available = r5;
            r2[3] = r3;
            r3 = {mode: "tcp", title: null, summary: null, available: null};
            r5 = "devices.network.tcpTitle";
            r5 = Reflect.apply(r6, r0, [r5]);
            r3.title = r5;
            r5 = "devices.network.tcpSummary";
            r5 = Reflect.apply(r6, r0, [r5]);
            r3.summary = r5;
            r5 = r4[21];
            r3.available = r5;
            r2[4] = r3;
            r3 = {mode: "p2p", title: null, summary: null, available: null};
            r5 = "devices.network.p2pTitle";
            r5 = Reflect.apply(r6, r0, [r5]);
            r3.title = r5;
            r5 = r4[26];
            if (r5) { block = 358; continue; }
            r8 = r4[23];
            r7 = "blocked";
            if (r8 === r7) { block = 347; continue; }
            r7 = r4[27];
            if (r7) { block = 347; continue; }
            r8 = r4[20];
            r1 = null;
            r1 = r8 == r1;
            r7 = void 0;
            if (r1) { block = 315; continue; }
            r7 = r8.available;
          case 315:
            if (r7) { block = 336; continue; }
            r7 = r4[22];
            if (r7) { block = 336; continue; }
            r7 = "devices.network.p2pUnavailable";
            r7 = Reflect.apply(r6, r0, [r7]);
            block = 345; continue;
          case 336:
            r8 = "devices.network.p2pNotReady";
            r7 = Reflect.apply(r6, r0, [r8]);
          case 345:
            block = 356; continue;
          case 347:
            r8 = "devices.p2p.blocked";
            r7 = Reflect.apply(r6, r0, [r8]);
          case 356:
            block = 367; continue;
          case 358:
            r8 = "devices.network.p2pSummary";
            r7 = Reflect.apply(r6, r0, [r8]);
          case 367:
            r3.summary = r7;
            r3.available = r5;
            r2[5] = r3;
            r3 = {mode: "tunnel", title: null, summary: null, available: null};
            r5 = "devices.network.tunnelTitle";
            r5 = Reflect.apply(r6, r0, [r5]);
            r3.title = r5;
            r5 = "devices.network.tunnelSummary";
            r5 = Reflect.apply(r6, r0, [r5]);
            r3.summary = r5;
            r5 = r4[19];
            r3.available = r5;
            r2[6] = r3;
            r3 = {mode: "wan", title: null, summary: null, available: null};
            r5 = "devices.network.wanTitle";
            r5 = Reflect.apply(r6, r0, [r5]);
            r3.title = r5;
            r5 = "devices.network.wanSummary";
            r5 = Reflect.apply(r6, r0, [r5]);
            r3.summary = r5;
            r5 = r4[15];
            r3.available = r5;
            r2[7] = r3;
            r3 = {mode: "cloudflare", title: null, summary: null, available: null};
            r5 = "devices.network.cloudflareTitle";
            r5 = Reflect.apply(r6, r0, [r5]);
            r3.title = r5;
            r5 = "devices.network.cloudflareSummary";
            r5 = Reflect.apply(r6, r0, [r5]);
            r3.summary = r5;
            r4 = r4[16];
            r3.available = r4;
            r2[8] = r3;
            return r2;
        }
      }
    }, env);
  }

  // F22877
  function make22877(env) {
    return H.capture(function fn22877() {
      const value = env[51];
      const get_filter = value.filter;
      const value2 = make31835(env);
      return Reflect.apply(get_filter, value, [value2]);
    }, env);
  }

  // F22878
  function make22878(env) {
    return H.capture(function fn22878() {
      const value = env[51];
      const get_find = value.find;
      const value2 = make31836(env);
      return Reflect.apply(get_find, value, [value2]);
    }, env);
  }

  // F22879
  function make22879(env) {
    return H.capture(function fn22879() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[54];
      r0 = void 0;
      if (!(r2)) {
        return r0;
      }
      r1 = r1[55];
      r1 = Reflect.apply(r1, r0, []);
      return r0;
    }, env);
  }

  // F22880
  function make22880(env) {
    return H.capture(function fn22880() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[57];
      r2 = r3.current;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {silent: true};
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22881 · modeRouteName
  function make22881(env) {
    return H.capture(function modeRouteName(arg1) {
    }, env);
  }

  // F22882 · liveRouteName
  function make22882(env) {
    return H.capture(function liveRouteName() {
    }, env);
  }

  // F22883 · testedLatency
  function make22883(env) {
    return H.capture(function testedLatency(arg1, arg2) {
    }, env);
  }

  // F22884
  function make22884(env) {
    return H.capture(function fn22884() {
      const value = env[65];
      value.current = true;
      return make31839(env);
    }, env);
  }

  // F22885
  function make22885(env) {
    return H.capture(function fn22885() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31840(scope));
    }, env);
  }

  // F22886
  function make22886(env) {
    return H.capture(function fn22886(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r1 = r3.label;
      if (!(r1)) {
        r4 = env;
        r5 = r3.route;
        r2 = "custom";
        if (!(r5 === r2)) {
          r5 = r4[3];
          r2 = env.p;
          r6 = r2[11];
          r2 = r3.route;
          r2 = r6[r2];
          r0 = void 0;
          r2 = Reflect.apply(r5, r0, [r2]);
        } else {
          r5 = env.p;
          r6 = r5[0];
          r5 = r5[1];
          r5 = r5[16];
          r0 = void 0;
          r5 = Reflect.apply(r6, r0, [r5]);
          r5 = r5.hostOfAddress;
          r3 = r3.url;
          if (!(r3)) {
            r3 = "";
          }
          r3 = Reflect.apply(r5, r0, [r3]);
          if (!(r3)) {
            r5 = r4[3];
            r4 = "devices.channel.custom";
            r3 = Reflect.apply(r5, r0, [r4]);
          }
          r2 = r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F22887
  function make22887(env) {
    return H.capture(function fn22887() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r4 = r3[35];
      r1 = null;
      r2 = null;
      if (!(r4)) {
        r5 = r3[37];
        if (!(!(r5 == r1))) {
          r5 = [];
        }
        r4 = r5.filter;
        r3 = make31841(r3);
        r5 = Reflect.apply(r4, r5, [r3]);
        r4 = r5.filter;
        r0 = void 0;
        r3 = make31842(r0);
        r4 = Reflect.apply(r4, r5, [r3]);
        r3 = r4.slice;
        r5 = Reflect.apply(r3, r4, []);
        r4 = r5.sort;
        r3 = make31843(r0);
        r3 = Reflect.apply(r4, r5, [r3]);
        r3 = r3[0];
        if (!(!(r3 == r1))) {
          r3 = null;
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F22888
  function make22888(env) {
    return H.capture(function fn22888() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r6 = env;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r5 = r3[16];
      r1 = void 0;
      r5 = Reflect.apply(r4, r1, [r5]);
      r7 = r5.deviceLinkDisplay;
      r5 = {connectionChannel: null, connectionLatencyMs: null, baseUrl: null, lanBaseUrl: null};
      r8 = r6[4];
      r9 = r8.connectionChannel;
      r5.connectionChannel = r9;
      r8 = r8.connectionLatencyMs;
      r5.connectionLatencyMs = r8;
      r10 = r6[47];
      r5.baseUrl = r10;
      r8 = r6[11];
      r5.lanBaseUrl = r8;
      r5 = Reflect.apply(r7, r1, [r5]);
      r7 = r5.kind;
      r9 = "custom";
      if (!(r7 === r9)) {
        r8 = r5.kind;
        r7 = "relay";
        if (!(r8 === r7)) {
          r8 = r5.kind;
          r7 = "ipv6";
          if (!(r8 === r7)) {
            r8 = r5.kind;
            r7 = "";
            if (r8) {
              r8 = r6[3];
              r12 = r5.kind;
              r5 = globalThis;
              r5 = H.globalValue("HermesInternal");
              r11 = r5.concat;
              r5 = "devices.channel.";
              r5 = Reflect.apply(r11, r5, [r12]);
              r7 = Reflect.apply(r8, r1, [r5]);
            }
          } else {
            r8 = r6[3];
            r5 = "devices.network.routeIpv6";
            r7 = Reflect.apply(r8, r1, [r5]);
          }
        } else {
          r8 = r6[3];
          r5 = "devices.channel.relay";
          r7 = Reflect.apply(r8, r1, [r5]);
        }
      } else {
        r12 = r6[49];
        r0 = 0;
        if (!(r12 >= r0)) {
          r8 = r6[3];
          r5 = "devices.channel.custom";
          r5 = Reflect.apply(r8, r1, [r5]);
        } else {
          r8 = r3[16];
          r8 = Reflect.apply(r4, r1, [r8]);
          r11 = r8.customRouteLabel;
          r8 = r6[48];
          r8 = r8[r12];
          r5 = Reflect.apply(r11, r1, [r8]);
        }
        r7 = r5;
      }
      r5 = r6[60];
      r8 = r6[59];
      if (!(typeof r8 === "function")) {
        r19 = "Trying to call a non-function";
        r8 = H.invalid(r19);
      }
      r18 = r6[46];
      r8 = "lan";
      if (!(r18 === r8)) {
        r11 = "ipv6";
        if (!(r18 === r11)) {
          r12 = "relay";
          if (!(r18 === r12)) {
            r13 = "tunnel";
            if (!(r18 === r13)) {
              r14 = "p2p";
              if (!(r18 === r14)) {
                r15 = "tcp";
                if (!(r18 === r15)) {
                  r16 = "cloudflare";
                  if (!(r18 === r16)) {
                    r17 = null;
                    if (!(!(r18 === r9))) {
                      r17 = r9;
                    }
                    r16 = r17;
                  }
                  r15 = r16;
                }
                r14 = r15;
              }
              r13 = r14;
            }
            r12 = r13;
          }
          r11 = r12;
        }
        r8 = r11;
      }
      if (!(typeof r5 === "function")) {
        r19 = "Trying to call a non-function";
        r5 = H.invalid(r19);
      }
      r5 = H.scope(null);
      r5[0] = r8;
      r5[1] = r10;
      r10 = r6[37];
      r6 = void 0;
      if (r10) {
        r6 = void 0;
        if (r8) {
          if (!(r8 === r9)) {
            r9 = r10.find;
            r8 = make31838(r5);
            r8 = Reflect.apply(r9, r10, [r8]);
          } else {
            r9 = r10.find;
            r5 = make31837(r5);
            r8 = Reflect.apply(r9, r10, [r5]);
          }
          r6 = void 0;
          if (r8) {
            r10 = r8.state;
            r9 = "reachable";
            r5 = null;
            if (!(!(r10 === r9))) {
              r9 = r8.latencyMs;
              r5 = null;
              if (!(!(typeof r9 === "number"))) {
                r5 = r8.latencyMs;
              }
            }
            r6 = r5;
          }
        }
      }
      r5 = [];
      r5[0] = r7;
      r3 = r3[26];
      r3 = Reflect.apply(r4, r1, [r3]);
      r4 = r3.formatLatencyMs;
      r3 = void 0;
      if (!(!(typeof r6 === "number"))) {
        r3 = r6;
      }
      r3 = Reflect.apply(r4, r1, [r3]);
      r5[1] = r3;
      r4 = r5.filter;
      r3 = globalThis;
      r3 = H.globalValue("Boolean");
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r5.join;
      r3 = " · ";
      r3 = Reflect.apply(r4, r5, [r3]);
      return r3;
    }, env);
  }

  // F22889 · onPress
  function make22889(env) {
    return H.capture(function onPress() {
      const value = env[68];
      value();
      return void 0;
    }, env);
  }

  // F22890
  function make22890(env) {
    return H.capture(function fn22890(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38;
      r7 = env;
      r8 = H.scope(env);
      r3 = arg1;
      r8[0] = r3;
      r11 = r3.mode;
      r10 = r7[53];
      r5 = r3.mode;
      r4 = "auto";
      if (!(r5 === r4)) {
        r4 = r7[60];
        r5 = r7[58];
        r19 = r3.mode;
        if (!(typeof r5 === "function")) {
          r30 = "Trying to call a non-function";
          r5 = H.invalid(r30);
        }
        r6 = "lan";
        if (!(r19 === r6)) {
          r5 = "direct";
          if (!(r19 === r5)) {
            r9 = "relay";
            r12 = "wan";
            if (!(r19 === r12)) {
              r12 = "ipv6";
              if (!(r19 === r12)) {
                r13 = "tunnel";
                if (!(r19 === r13)) {
                  r14 = "p2p";
                  if (!(r19 === r14)) {
                    r15 = "tcp";
                    if (!(r19 === r15)) {
                      r16 = "cloudflare";
                      if (!(r19 === r16)) {
                        r18 = "custom";
                        r17 = null;
                        if (!(!(r19 === r18))) {
                          r17 = r18;
                        }
                        r16 = r17;
                      }
                      r15 = r16;
                    }
                    r14 = r15;
                  }
                  r13 = r14;
                }
                r12 = r13;
              }
              r9 = r12;
            }
            r5 = r9;
          }
          r6 = r5;
        }
        if (!(typeof r4 === "function")) {
          r30 = "Trying to call a non-function";
          r4 = H.invalid(r30);
        }
        r4 = H.scope(null);
        r4[0] = r6;
        r9 = r7[37];
        r25 = void 0;
        if (r9) {
          r25 = void 0;
          if (r6) {
            r5 = "custom";
            if (!(r6 === r5)) {
              r6 = r9.find;
              r5 = make31838(r4);
              r5 = Reflect.apply(r6, r9, [r5]);
            } else {
              r6 = r9.find;
              r4 = make31837(r4);
              r5 = Reflect.apply(r6, r9, [r4]);
            }
            r25 = void 0;
            if (r5) {
              r9 = r5.state;
              r6 = "reachable";
              r4 = null;
              if (!(!(r9 === r6))) {
                r6 = r5.latencyMs;
                r4 = null;
                if (!(!(typeof r6 === "number"))) {
                  r4 = r5.latencyMs;
                }
              }
              r25 = r4;
            }
          }
        }
      } else {
        r4 = r7[60];
        r5 = r7[59];
        if (!(typeof r5 === "function")) {
          r30 = "Trying to call a non-function";
          r5 = H.invalid(r30);
        }
        r18 = r7[46];
        r9 = "lan";
        if (!(r18 === r9)) {
          r5 = "ipv6";
          if (!(r18 === r5)) {
            r6 = "relay";
            if (!(r18 === r6)) {
              r12 = "tunnel";
              if (!(r18 === r12)) {
                r13 = "p2p";
                if (!(r18 === r13)) {
                  r14 = "tcp";
                  if (!(r18 === r14)) {
                    r15 = "cloudflare";
                    if (!(r18 === r15)) {
                      r17 = "custom";
                      r16 = null;
                      if (!(!(r18 === r17))) {
                        r16 = r17;
                      }
                      r15 = r16;
                    }
                    r14 = r15;
                  }
                  r13 = r14;
                }
                r12 = r13;
              }
              r6 = r12;
            }
            r5 = r6;
          }
          r9 = r5;
        }
        if (!(typeof r4 === "function")) {
          r30 = "Trying to call a non-function";
          r4 = H.invalid(r30);
        }
        r5 = H.scope(null);
        r5[0] = r9;
        r12 = r7[37];
        r4 = void 0;
        if (r12) {
          r4 = void 0;
          if (r9) {
            r6 = "custom";
            if (!(r9 === r6)) {
              r9 = r12.find;
              r6 = make31838(r5);
              r6 = Reflect.apply(r9, r12, [r6]);
            } else {
              r9 = r12.find;
              r5 = make31837(r5);
              r6 = Reflect.apply(r9, r12, [r5]);
            }
            r4 = void 0;
            if (r6) {
              r12 = r6.state;
              r9 = "reachable";
              r5 = null;
              if (!(!(r12 === r9))) {
                r9 = r6.latencyMs;
                r5 = null;
                if (!(!(typeof r9 === "number"))) {
                  r5 = r6.latencyMs;
                }
              }
              r4 = r5;
            }
          }
        }
        r25 = r4;
      }
      r22 = r3.mode;
      if (!(!(typeof r25 === "number"))) {
        r4 = env.p;
        r1 = r4[13];
        if (!(r25 <= r1)) {
          r1 = r4[14];
          if (!(r25 <= r1)) {
            r19 = r7[2];
            r23 = r19.error;
          } else {
            r5 = r7[2];
            r23 = r5.warn;
            r19 = r5;
          }
        } else {
          r5 = r7[2];
          r23 = r5.success;
          r19 = r5;
        }
      } else {
        r5 = r7[2];
        r23 = r5.textMuted;
        r19 = r5;
      }
      r9 = arg2;
      r16 = env.p;
      r17 = r16[7];
      r6 = r17.jsxs;
      r13 = r16[4];
      r5 = r13.TouchableOpacity;
      r4 = {onPress: null, style: null, accessibilityRole: "radio", accessibilityState: null, accessibilityLabel: null, children: null};
      r8 = make31844(r8);
      r4.onPress = r8;
      r12 = r16[17];
      r14 = r12.row;
      r8 = [];
      r8[0] = r14;
      r0 = 0;
      r1 = r9 > r0;
      r15 = null;
      r9 = null;
      if (r1) {
        r14 = {borderTopWidth: null, borderTopColor: null};
        r18 = r13.StyleSheet;
        r18 = r18.hairlineWidth;
        r14.borderTopWidth = r18;
        r18 = r19.border;
        r14.borderTopColor = r18;
        r9 = r14;
      }
      r8[1] = r9;
      r14 = r3.available;
      r9 = null;
      if (!(r14)) {
        r9 = r12.rowDim;
      }
      r2 = r11 === r10;
      r8[2] = r9;
      r4.style = r8;
      r8 = {selected: null, disabled: null};
      r8.selected = r2;
      r9 = r3.available;
      r1 = !r9;
      r8.disabled = r1;
      r4.accessibilityState = r8;
      r24 = r7[3];
      r8 = {title: null};
      r7 = r3.title;
      r8.title = r7;
      r7 = "devices.network.channelA11y";
      r1 = void 0;
      r7 = Reflect.apply(r24, r1, [r7, r8]);
      r4.accessibilityLabel = r7;
      r9 = r17.jsxs;
      r8 = r13.View;
      r7 = {style: null, children: null};
      r10 = r12.rowMain;
      r7.style = r10;
      r18 = r17.jsx;
      r11 = r16[6];
      r14 = r11.default;
      r10 = {style: null, children: null};
      r21 = r12.rowTitle;
      r20 = [];
      r20[0] = r21;
      r21 = {color: null};
      r26 = r19.text;
      r21.color = r26;
      r20[1] = r21;
      r10.style = r20;
      r20 = r3.title;
      r10.children = r20;
      r14 = Reflect.apply(r18, r1, [r14, r10]);
      r10 = [];
      r10[0] = r14;
      r20 = r17.jsx;
      r18 = r11.default;
      r14 = {style: null, children: null};
      r26 = r12.rowSummary;
      r21 = [];
      r21[0] = r26;
      r26 = {color: null};
      r27 = r19.textSecondary;
      r26.color = r27;
      r21[1] = r26;
      r14.style = r21;
      r21 = r3.summary;
      r14.children = r21;
      r14 = Reflect.apply(r20, r1, [r18, r14]);
      r10[1] = r14;
      r7.children = r10;
      r8 = Reflect.apply(r9, r1, [r8, r7]);
      r7 = [];
      r7[0] = r8;
      r10 = r17.jsxs;
      r9 = r13.View;
      r8 = {style: null, children: null};
      r14 = r12.rowRight;
      r8.style = r14;
      r18 = r17.jsx;
      r14 = r11.default;
      r11 = {style: null, children: null};
      r21 = r12.rowLatency;
      r20 = [];
      r20[0] = r21;
      r21 = {color: null};
      r21.color = r23;
      r20[1] = r21;
      r11.style = r20;
      r23 = "—";
      r20 = r23;
      if (!(!(typeof r25 === "number"))) {
        r21 = "wan";
        if (!(r22 === r21)) {
          r22 = r16[0];
          r21 = r16[1];
          r21 = r21[26];
          r21 = Reflect.apply(r22, r1, [r21]);
          r21 = r21.formatLatencyMs;
          r21 = Reflect.apply(r21, r1, [r25]);
          if (!(!(r21 == r15))) {
            r21 = r23;
          }
        } else {
          r26 = r16[0];
          r22 = r16[1];
          r22 = r22[26];
          r22 = Reflect.apply(r26, r1, [r22]);
          r22 = r22.formatLatencyMs;
          r22 = Reflect.apply(r22, r1, [r25]);
          if (!(!(r22 == r15))) {
            r22 = r23;
          }
          r23 = {latency: null};
          r23.latency = r22;
          r22 = "svc.net.entryLatency";
          r21 = Reflect.apply(r24, r1, [r22, r23]);
        }
        r20 = r21;
      }
      r11.children = r20;
      r14 = Reflect.apply(r18, r1, [r14, r11]);
      r11 = [];
      r11[0] = r14;
      r14 = r17.jsx;
      r13 = r13.View;
      r12 = r12.tick;
      r18 = [];
      r18[0] = r12;
      if (!(r2)) {
        r21 = r19.border;
      } else {
        r21 = r19.primary;
      }
      r12 = {style: null, children: null};
      r20 = {borderColor: null};
      r20.borderColor = r21;
      r18[1] = r20;
      r12.style = r18;
      r15 = null;
      if (r2) {
        r18 = r17.jsx;
        r17 = r16[0];
        r16 = r16[1];
        r16 = r16[27];
        r16 = Reflect.apply(r17, r1, [r16]);
        r17 = r16.IconCheckOutline16;
        r16 = {size: 14, color: null};
        r19 = r19.primary;
        r16.color = r19;
        r15 = Reflect.apply(r18, r1, [r17, r16]);
      }
      r12.children = r15;
      r12 = Reflect.apply(r14, r1, [r13, r12]);
      r11[1] = r12;
      r8.children = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r7[1] = r8;
      r4.children = r7;
      r3 = r3.mode;
      r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F22891
  function make22891(env) {
    return H.capture(function fn22891(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = H.scope(env);
            r4 = arg1;
            r8[0] = r4;
            r6 = r4.url;
            r5 = r6.trim;
            r9 = Reflect.apply(r5, r6, []);
            r5 = r4.name;
            r12 = "";
            r19 = r12;
            if (!(typeof r5 === "string")) { block = 58; continue; }
            r5 = r4.name;
            r4 = r5.trim;
            r19 = Reflect.apply(r4, r5, []);
          case 58:
            r4 = env;
            r10 = arg2;
            if (r19) { block = 113; continue; }
            r6 = r4[3];
            r5 = "devices.network.customLabel";
            r1 = void 0;
            r11 = Reflect.apply(r6, r1, [r5]);
            r0 = 1;
            r7 = r10 + r0;
            r5 = globalThis;
            r5 = H.globalValue("HermesInternal");
            r6 = r5.concat;
            r5 = " ";
            r19 = Reflect.apply(r6, r12, [r11, r5, r7]);
          case 113:
            r5 = r4[53];
            r6 = "custom";
            r2 = r5 === r6;
            if (!r2) { block = 207; continue; }
            r5 = r4[4];
            r7 = r5.customRouteUrl;
            if (r7) { block = 144; continue; }
            r7 = r12;
          case 144:
            r5 = r7.trim;
            r11 = Reflect.apply(r5, r7, []);
            r7 = r11.replace;
            r5 = new RegExp("\\/+$", "");
            r7 = Reflect.apply(r7, r11, [r5, r12]);
            r11 = r9.replace;
            r5 = new RegExp("\\/+$", "");
            r5 = Reflect.apply(r11, r9, [r5, r12]);
            r2 = r7 === r5;
          case 207:
            r5 = r4[60];
            if (typeof r5 === "function") { block = 229; continue; }
            r28 = "Trying to call a non-function";
            r5 = H.invalid(r28);
          case 229:
            r5 = H.scope(null);
            r5[0] = r6;
            r5[1] = r9;
            r7 = r4[37];
            r1 = void 0;
            r23 = void 0;
            if (!r7) { block = 314; continue; }
            r6 = r7.find;
            r5 = make31837(r5);
            r6 = Reflect.apply(r6, r7, [r5]);
            r23 = void 0;
            if (!r6) { block = 314; continue; }
            r11 = r6.state;
            r7 = "reachable";
            r5 = null;
            if (!(r11 === r7)) { block = 311; continue; }
            r7 = r6.latencyMs;
            r5 = null;
            if (!(typeof r7 === "number")) { block = 311; continue; }
            r5 = r6.latencyMs;
          case 311:
            r23 = r5;
          case 314:
            if (!(typeof r23 === "number")) { block = 382; continue; }
            r5 = env.p;
            r3 = r5[13];
            if (r23 <= r3) { block = 367; continue; }
            r3 = r5[14];
            if (r23 <= r3) { block = 352; continue; }
            r20 = r4[2];
            r22 = r20.error;
            block = 365; continue;
          case 352:
            r6 = r4[2];
            r22 = r6.warn;
            r20 = r6;
          case 365:
            block = 380; continue;
          case 367:
            r6 = r4[2];
            r22 = r6.success;
            r20 = r6;
          case 380:
            block = 394; continue;
          case 382:
            r6 = r4[2];
            r22 = r6.textMuted;
            r20 = r6;
          case 394:
            r17 = env.p;
            r18 = r17[7];
            r7 = r18.jsxs;
            r14 = r17[4];
            r6 = r14.TouchableOpacity;
            r5 = {onPress: null, style: null, accessibilityRole: "radio", accessibilityState: null, accessibilityLabel: null, children: null};
            r8 = make31845(r8);
            r5.onPress = r8;
            r13 = r17[17];
            r11 = r13.row;
            r8 = [];
            r8[0] = r11;
            r11 = r4[52];
            r11 = r11.length;
            r0 = 0;
            if (r11 > r0) { block = 476; continue; }
            r3 = r10 > r0;
            r10 = null;
            if (!r3) { block = 508; continue; }
          case 476:
            r11 = {borderTopWidth: null, borderTopColor: null};
            r12 = r14.StyleSheet;
            r12 = r12.hairlineWidth;
            r11.borderTopWidth = r12;
            r12 = r20.border;
            r11.borderTopColor = r12;
            r10 = r11;
          case 508:
            r8[1] = r10;
            r5.style = r8;
            r8 = {selected: null};
            r8.selected = r2;
            r5.accessibilityState = r8;
            r10 = r4[3];
            r8 = {title: null};
            r8.title = r19;
            r4 = "devices.network.channelA11y";
            r4 = Reflect.apply(r10, r1, [r4, r8]);
            r5.accessibilityLabel = r4;
            r10 = r18.jsx;
            r8 = r14.View;
            r4 = {style: null, children: null};
            r11 = r13.rowMain;
            r4.style = r11;
            r16 = r18.jsx;
            r12 = r17[6];
            r15 = r12.default;
            r11 = {style: null, children: null};
            r24 = r13.rowTitle;
            r21 = [];
            r21[0] = r24;
            r24 = {color: null};
            r25 = r20.text;
            r24.color = r25;
            r21[1] = r24;
            r11.style = r21;
            r11.children = r19;
            r11 = Reflect.apply(r16, r1, [r15, r11]);
            r4.children = r11;
            r8 = Reflect.apply(r10, r1, [r8, r4]);
            r4 = [];
            r4[0] = r8;
            r11 = r18.jsxs;
            r10 = r14.View;
            r8 = {style: null, children: null};
            r15 = r13.rowRight;
            r8.style = r15;
            r16 = r18.jsx;
            r15 = r12.default;
            r12 = {style: null, children: null};
            r21 = r13.rowLatency;
            r19 = [];
            r19[0] = r21;
            r21 = {color: null};
            r21.color = r22;
            r19[1] = r21;
            r12.style = r19;
            r22 = "—";
            r19 = r22;
            if (!(typeof r23 === "number")) { block = 798; continue; }
            r24 = r17[0];
            r21 = r17[1];
            r21 = r21[26];
            r21 = Reflect.apply(r24, r1, [r21]);
            r21 = r21.formatLatencyMs;
            r21 = Reflect.apply(r21, r1, [r23]);
            r3 = null;
            if (!(r21 == r3)) { block = 795; continue; }
            r21 = r22;
          case 795:
            r19 = r21;
          case 798:
            r12.children = r19;
            r15 = Reflect.apply(r16, r1, [r15, r12]);
            r12 = [];
            r12[0] = r15;
            r15 = r18.jsx;
            r14 = r14.View;
            r13 = r13.tick;
            r16 = [];
            r16[0] = r13;
            if (r2) { block = 850; continue; }
            r21 = r20.border;
            block = 855; continue;
          case 850:
            r21 = r20.primary;
          case 855:
            r13 = {style: null, children: null};
            r19 = {borderColor: null};
            r19.borderColor = r21;
            r16[1] = r19;
            r13.style = r16;
            r16 = null;
            if (!r2) { block = 937; continue; }
            r19 = r18.jsx;
            r18 = r17[0];
            r17 = r17[1];
            r17 = r17[27];
            r17 = Reflect.apply(r18, r1, [r17]);
            r18 = r17.IconCheckOutline16;
            r17 = {size: 14, color: null};
            r20 = r20.primary;
            r17.color = r20;
            r16 = Reflect.apply(r19, r1, [r18, r17]);
          case 937:
            r13.children = r16;
            r13 = Reflect.apply(r15, r1, [r14, r13]);
            r12[1] = r13;
            r8.children = r12;
            r8 = Reflect.apply(r11, r1, [r10, r8]);
            r4[1] = r8;
            r5.children = r4;
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r8 = r4.concat;
            r4 = "custom:";
            r4 = Reflect.apply(r8, r4, [r9]);
            r4 = Reflect.apply(r7, r1, [r6, r5, r4]);
            return r4;
        }
      }
    }, env);
  }

  // F22892 · onPress
  function make22892(env) {
    return H.capture(function onPress() {
      const value = env[55];
      value();
      return void 0;
    }, env);
  }

  // F22893
  function make22893(env) {
    return H.capture(function fn22893(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = H.scope(null);
            r5 = arg1;
            r2[0] = r5;
            r3 = "custom";
            if (r5 === r3) { block = 949; continue; }
            r7 = env;
            r4 = r7[37];
            r3 = r4.find;
            r2 = make31846(r2);
            r12 = Reflect.apply(r3, r4, [r2]);
            r14 = r7[3];
            r13 = env.p;
            r2 = r13[11];
            r2 = r2[r5];
            r0 = void 0;
            r19 = Reflect.apply(r14, r0, [r2]);
            if (!r12) { block = 87; continue; }
            r3 = r12.state;
            r2 = "missing";
            if (r3 === r2) { block = 945; continue; }
          case 87:
            if (r12) { block = 361; continue; }
            r2 = r7[35];
            if (r2) { block = 104; continue; }
            r1 = null;
            return r1;
          case 104:
            r9 = r13[7];
            r4 = r9.jsxs;
            r10 = r13[4];
            r3 = r10.View;
            r2 = {style: null, children: null};
            r11 = r13[17];
            r8 = r11.resultRow;
            r6 = [];
            r6[0] = r8;
            r8 = {borderTopColor: null, borderTopWidth: null};
            r16 = r7[2];
            r15 = r16.border;
            r8.borderTopColor = r15;
            r10 = r10.StyleSheet;
            r10 = r10.hairlineWidth;
            r8.borderTopWidth = r10;
            r6[1] = r8;
            r2.style = r6;
            r15 = r9.jsx;
            r8 = r13[6];
            r10 = r8.default;
            r6 = {style: null, children: null};
            r18 = r11.resultName;
            r17 = [];
            r17[0] = r18;
            r18 = r11.resultCopy;
            r17[1] = r18;
            r18 = {color: null};
            r20 = r16.text;
            r18.color = r20;
            r17[2] = r18;
            r6.style = r17;
            r6.children = r19;
            r10 = Reflect.apply(r15, r0, [r10, r6]);
            r6 = [];
            r6[0] = r10;
            r10 = r9.jsx;
            r9 = r8.default;
            r8 = {style: null, children: null};
            r15 = r11.resultValue;
            r11 = [];
            r11[0] = r15;
            r15 = {color: null};
            r16 = r16.textMuted;
            r15.color = r16;
            r11[1] = r15;
            r8.style = r11;
            r11 = "devices.network.testRunning";
            r11 = Reflect.apply(r14, r0, [r11]);
            r8.children = r11;
            r8 = Reflect.apply(r10, r0, [r9, r8]);
            r6[1] = r8;
            r2.children = r6;
            r2 = Reflect.apply(r4, r0, [r3, r2, r5]);
            return r2;
          case 361:
            r9 = r13[7];
            r4 = r9.jsxs;
            r6 = r13[4];
            r3 = r6.View;
            r2 = {style: null, children: null};
            r10 = r13[17];
            r11 = r10.resultRow;
            r8 = [];
            r8[0] = r11;
            r11 = {borderTopColor: null, borderTopWidth: null};
            r7 = r7[2];
            r15 = r7.border;
            r11.borderTopColor = r15;
            r15 = r6.StyleSheet;
            r15 = r15.hairlineWidth;
            r11.borderTopWidth = r15;
            r8[1] = r11;
            r2.style = r8;
            r15 = r9.jsxs;
            r11 = r6.View;
            r6 = {style: null, children: null};
            r8 = r10.resultCopy;
            r6.style = r8;
            r18 = r9.jsx;
            r8 = r13[6];
            r17 = r8.default;
            r16 = {style: null, children: null};
            r21 = r10.resultName;
            r20 = [];
            r20[0] = r21;
            r21 = {color: null};
            r22 = r7.text;
            r21.color = r22;
            r20[1] = r21;
            r16.style = r20;
            r16.children = r19;
            r17 = Reflect.apply(r18, r0, [r17, r16]);
            r16 = [];
            r16[0] = r17;
            r19 = r9.jsx;
            r18 = r8.default;
            r17 = {style: null, children: null};
            r21 = r10.resultNote;
            r20 = [];
            r20[0] = r21;
            r21 = {color: null};
            r22 = r7.textSecondary;
            r21.color = r22;
            r20[1] = r21;
            r17.style = r20;
            r20 = r12.note;
            r17.children = r20;
            r17 = Reflect.apply(r19, r0, [r18, r17]);
            r16[1] = r17;
            r6.children = r16;
            r11 = Reflect.apply(r15, r0, [r11, r6]);
            r6 = [];
            r6[0] = r11;
            r9 = r9.jsx;
            r8 = r8.default;
            r11 = r10.resultValue;
            r10 = [];
            r10[0] = r11;
            r15 = r12.state;
            r11 = "reachable";
            if (r15 === r11) { block = 715; continue; }
            r16 = r12.state;
            r15 = "missing";
            if (r16 === r15) { block = 708; continue; }
            r16 = r12.state;
            r15 = "unverified";
            if (r16 === r15) { block = 708; continue; }
            r16 = r7.error;
            block = 713; continue;
          case 708:
            r16 = r7.textMuted;
          case 713:
            block = 721; continue;
          case 715:
            r16 = r7.success;
          case 721:
            r7 = {numberOfLines: 1, style: null, children: null};
            r15 = {color: null};
            r15.color = r16;
            r10[1] = r15;
            r7.style = r10;
            r10 = r12.state;
            if (r10 === r11) { block = 819; continue; }
            r11 = r12.state;
            r10 = "missing";
            if (r11 === r10) { block = 808; continue; }
            r11 = r12.state;
            r10 = "unverified";
            if (r11 === r10) { block = 797; continue; }
            r10 = "devices.network.unreachable";
            r10 = Reflect.apply(r14, r0, [r10]);
            block = 806; continue;
          case 797:
            r11 = "devices.network.unverified";
            r10 = Reflect.apply(r14, r0, [r11]);
          case 806:
            block = 817; continue;
          case 808:
            r11 = "devices.network.missing";
            r10 = Reflect.apply(r14, r0, [r11]);
          case 817:
            block = 918; continue;
          case 819:
            r11 = r12.entryOnly;
            r15 = r13[0];
            r13 = r13[1];
            r13 = r13[26];
            r13 = Reflect.apply(r15, r0, [r13]);
            r13 = r13.formatLatencyMs;
            r12 = r12.latencyMs;
            r12 = Reflect.apply(r13, r0, [r12]);
            r1 = null;
            if (r11) { block = 882; continue; }
            r11 = r12;
            if (!(r12 == r1)) { block = 880; continue; }
            r13 = "devices.network.unverified";
            r11 = Reflect.apply(r14, r0, [r13]);
          case 880:
            block = 915; continue;
          case 882:
            if (!(r12 == r1)) { block = 895; continue; }
            r13 = "devices.network.unverified";
            r12 = Reflect.apply(r14, r0, [r13]);
          case 895:
            r13 = {latency: null};
            r13.latency = r12;
            r12 = "svc.net.entryLatency";
            r11 = Reflect.apply(r14, r0, [r12, r13]);
          case 915:
            r10 = r11;
          case 918:
            r7.children = r10;
            r7 = Reflect.apply(r9, r0, [r8, r7]);
            r6[1] = r7;
            r2.children = r6;
            r2 = Reflect.apply(r4, r0, [r3, r2, r5]);
            return r2;
          case 945:
            r0 = null;
            return r0;
          case 949:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F22894
  function make22894(env) {
    return H.capture(function fn22894(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r2 = H.scope(null);
            r3 = arg1;
            r5 = r3.url;
            r4 = r5.trim;
            r7 = Reflect.apply(r4, r5, []);
            r2[0] = r7;
            r5 = r12[37];
            r4 = r5.find;
            r2 = make31847(r2);
            r11 = Reflect.apply(r4, r5, [r2]);
            r16 = r11;
            if (!r16) { block = 60; continue; }
            r16 = r11.label;
          case 60:
            if (r16) { block = 96; continue; }
            r2 = env.p;
            r4 = r2[0];
            r2 = r2[1];
            r2 = r2[16];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2.customRouteLabel;
            r16 = Reflect.apply(r2, r0, [r3]);
          case 96:
            if (r11) { block = 431; continue; }
            r2 = r12[35];
            if (r2) { block = 113; continue; }
            r0 = null;
            return r0;
          case 113:
            r10 = env.p;
            r2 = r10[7];
            r5 = r2.jsxs;
            r2 = r10[4];
            r4 = r2.View;
            r3 = {style: null, children: null};
            r2 = r10[17];
            r6 = r2.resultRow;
            r2 = [];
            r2[0] = r6;
            r6 = {borderTopColor: null, borderTopWidth: null};
            r14 = r12[2];
            r8 = r14.border;
            r6.borderTopColor = r8;
            r8 = r10[4];
            r8 = r8.StyleSheet;
            r8 = r8.hairlineWidth;
            r6.borderTopWidth = r8;
            r2[1] = r6;
            r3.style = r2;
            r2 = r10[7];
            r8 = r2.jsx;
            r2 = r10[6];
            r6 = r2.default;
            r2 = {style: null, children: null};
            r9 = r10[17];
            r13 = r9.resultName;
            r9 = [];
            r9[0] = r13;
            r13 = r10[17];
            r13 = r13.resultCopy;
            r9[1] = r13;
            r13 = {color: null};
            r15 = r14.text;
            r13.color = r15;
            r9[2] = r13;
            r2.style = r9;
            r2.children = r16;
            r0 = void 0;
            r6 = Reflect.apply(r8, r0, [r6, r2]);
            r2 = [];
            r2[0] = r6;
            r6 = r10[7];
            r9 = r6.jsx;
            r6 = r10[6];
            r8 = r6.default;
            r6 = {style: null, children: null};
            r10 = r10[17];
            r13 = r10.resultValue;
            r10 = [];
            r10[0] = r13;
            r13 = {color: null};
            r14 = r14.textMuted;
            r13.color = r14;
            r10[1] = r13;
            r6.style = r10;
            r13 = r12[3];
            r10 = "devices.network.testRunning";
            r10 = Reflect.apply(r13, r0, [r10]);
            r6.children = r10;
            r6 = Reflect.apply(r9, r0, [r8, r6]);
            r2[1] = r6;
            r3.children = r2;
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r6 = r2.concat;
            r2 = "custom:";
            r2 = Reflect.apply(r6, r2, [r7]);
            r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
            return r2;
          case 431:
            r13 = env.p;
            r2 = r13[7];
            r5 = r2.jsxs;
            r2 = r13[4];
            r4 = r2.View;
            r3 = {style: null, children: null};
            r2 = r13[17];
            r6 = r2.resultRow;
            r2 = [];
            r2[0] = r6;
            r8 = {borderTopColor: null, borderTopWidth: null};
            r6 = r12[2];
            r9 = r6.border;
            r8.borderTopColor = r9;
            r9 = r13[4];
            r9 = r9.StyleSheet;
            r9 = r9.hairlineWidth;
            r8.borderTopWidth = r9;
            r2[1] = r8;
            r3.style = r2;
            r2 = r13[7];
            r9 = r2.jsxs;
            r2 = r13[4];
            r8 = r2.View;
            r2 = {style: null, children: null};
            r10 = r13[17];
            r10 = r10.resultCopy;
            r2.style = r10;
            r10 = r13[7];
            r15 = r10.jsx;
            r10 = r13[6];
            r14 = r10.default;
            r10 = {style: null, children: null};
            r17 = r13[17];
            r18 = r17.resultName;
            r17 = [];
            r17[0] = r18;
            r18 = {color: null};
            r19 = r6.text;
            r18.color = r19;
            r17[1] = r18;
            r10.style = r17;
            r10.children = r16;
            r0 = void 0;
            r14 = Reflect.apply(r15, r0, [r14, r10]);
            r10 = [];
            r10[0] = r14;
            r14 = r13[7];
            r16 = r14.jsx;
            r14 = r13[6];
            r15 = r14.default;
            r14 = {style: null, children: null};
            r17 = r13[17];
            r18 = r17.resultNote;
            r17 = [];
            r17[0] = r18;
            r18 = {color: null};
            r19 = r6.textSecondary;
            r18.color = r19;
            r17[1] = r18;
            r14.style = r17;
            r17 = r11.note;
            r14.children = r17;
            r14 = Reflect.apply(r16, r0, [r15, r14]);
            r10[1] = r14;
            r2.children = r10;
            r8 = Reflect.apply(r9, r0, [r8, r2]);
            r2 = [];
            r2[0] = r8;
            r8 = r13[7];
            r9 = r8.jsx;
            r8 = r13[6];
            r8 = r8.default;
            r10 = r13[17];
            r14 = r10.resultValue;
            r10 = [];
            r10[0] = r14;
            r15 = r11.state;
            r14 = "reachable";
            if (r15 === r14) { block = 838; continue; }
            r16 = r11.state;
            r15 = "missing";
            if (r16 === r15) { block = 831; continue; }
            r16 = r11.state;
            r15 = "unverified";
            if (r16 === r15) { block = 831; continue; }
            r16 = r6.error;
            block = 836; continue;
          case 831:
            r16 = r6.textMuted;
          case 836:
            block = 844; continue;
          case 838:
            r16 = r6.success;
          case 844:
            r6 = {numberOfLines: 1, style: null, children: null};
            r15 = {color: null};
            r15.color = r16;
            r10[1] = r15;
            r6.style = r10;
            r10 = r11.state;
            if (r10 === r14) { block = 954; continue; }
            r14 = r11.state;
            r10 = "missing";
            if (r14 === r10) { block = 939; continue; }
            r14 = r11.state;
            r10 = "unverified";
            if (r14 === r10) { block = 924; continue; }
            r14 = r12[3];
            r10 = "devices.network.unreachable";
            r10 = Reflect.apply(r14, r0, [r10]);
            block = 937; continue;
          case 924:
            r15 = r12[3];
            r14 = "devices.network.unverified";
            r10 = Reflect.apply(r15, r0, [r14]);
          case 937:
            block = 952; continue;
          case 939:
            r15 = r12[3];
            r14 = "devices.network.missing";
            r10 = Reflect.apply(r15, r0, [r14]);
          case 952:
            block = 1010; continue;
          case 954:
            r14 = r13[0];
            r13 = r13[1];
            r13 = r13[26];
            r13 = Reflect.apply(r14, r0, [r13]);
            r13 = r13.formatLatencyMs;
            r11 = r11.latencyMs;
            r11 = Reflect.apply(r13, r0, [r11]);
            r1 = null;
            if (!(r11 == r1)) { block = 1007; continue; }
            r13 = r12[3];
            r12 = "devices.network.unverified";
            r11 = Reflect.apply(r13, r0, [r12]);
          case 1007:
            r10 = r11;
          case 1010:
            r6.children = r10;
            r6 = Reflect.apply(r9, r0, [r8, r6]);
            r2[1] = r6;
            r3.children = r2;
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r6 = r2.concat;
            r2 = "custom:";
            r2 = Reflect.apply(r6, r2, [r7]);
            r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
            return r2;
        }
      }
    }, env);
  }

  // F22895
  function make22895(env) {
    return H.capture(function fn22895(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = env;
      r1 = arg1;
      r4 = r1.url;
      r5 = r1.waiting;
      r7 = env.p;
      r1 = r7[7];
      r3 = r1.jsx;
      r1 = r7[6];
      r2 = r1.default;
      r1 = {style: null, children: null};
      r7 = r7[17];
      r8 = r7.detailsText;
      r7 = [];
      r7[0] = r8;
      r8 = {color: null};
      r9 = r6[2];
      r9 = r9.textSecondary;
      r8.color = r9;
      r7[1] = r8;
      r1.style = r7;
      r6 = r6[3];
      r0 = void 0;
      if (!(r5)) {
        r5 = "devices.network.relaySpare";
        r8 = Reflect.apply(r6, r0, [r5]);
      } else {
        r5 = "devices.network.relayWaiting";
        r8 = Reflect.apply(r6, r0, [r5]);
      }
      r5 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r7 = r5.concat;
      r6 = " · ";
      r5 = "";
      r5 = Reflect.apply(r7, r5, [r4, r6, r8]);
      r1.children = r5;
      r1 = Reflect.apply(r3, r0, [r2, r1, r4]);
      return r1;
    }, env);
  }

  // F22896
  function make22896(env) {
    return H.capture(function fn22896(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = arg1;
      r1 = env.p;
      r4 = r1[0];
      r3 = r1[1];
      r3 = r3[16];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.customRouteLabel;
      r9 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.url;
      r8 = "";
      r4 = r8;
      if (!(!(typeof r3 === "string"))) {
        r2 = r3.trim;
        r4 = Reflect.apply(r2, r3, []);
      }
      r7 = env;
      r3 = r4.replace;
      r2 = new RegExp("\\/+$", "");
      r6 = Reflect.apply(r3, r4, [r2, r8]);
      r2 = r1[7];
      r4 = r2.jsx;
      r2 = r1[6];
      r3 = r2.default;
      r2 = {style: null, children: null};
      r1 = r1[17];
      r5 = r1.detailsText;
      r1 = [];
      r1[0] = r5;
      r5 = {color: null};
      r7 = r7[2];
      r7 = r7.textSecondary;
      r5.color = r7;
      r1[1] = r5;
      r2.style = r1;
      r1 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r7 = r5.concat;
      r5 = "：";
      r5 = Reflect.apply(r7, r8, [r9, r5, r6]);
      r2.children = r5;
      r1 = H.globalValue("HermesInternal");
      r5 = r1.concat;
      r1 = "custom-current:";
      r1 = Reflect.apply(r5, r1, [r6]);
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F31818 · stop
  function make31818(env) {
    return H.capture(function stop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[0];
      r1 = null;
      if (!(r3 === r1)) {
        r3 = globalThis;
        r4 = H.globalValue("clearInterval");
        r3 = r2[0];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
      }
      r2[0] = r1;
      r1 = void 0;
      return r1;
    }, env);
  }

  // F31819
  function make31819(env) {
    return H.capture(function fn31819() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env.p;
      r2 = r1[2];
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r2 = env;
      r4 = r1[1];
      r3 = r4.current;
      r3 = Reflect.apply(r3, r4, []);
      r3 = r2[0];
      r0 = null;
      if (!(!(r3 === r0))) {
        r3 = globalThis;
        r4 = H.globalValue("setInterval");
        r3 = r1[0];
        r0 = void 0;
        r1 = make36576(r1);
        r1 = Reflect.apply(r4, r0, [r1, r3]);
        r2[0] = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31820
  function make31820(env) {
    return H.capture(function fn31820() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[0];
      r0 = null;
      if (!(r3 === r0)) {
        r3 = globalThis;
        r4 = H.globalValue("clearInterval");
        r3 = r2[0];
        r1 = void 0;
        r3 = Reflect.apply(r4, r1, [r3]);
      }
      r2[0] = r0;
      r3 = r2[1];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, []);
      r2 = r2[2];
      r2 = Reflect.apply(r2, r0, []);
      return r0;
    }, env);
  }

  // F31821
  function make31821(env) {
    return H.capture(function fn31821(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make36577(scope));
    }, env);
  }

  // F31822
  function make31822(env) {
    return H.capture(function fn31822() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make36578(scope));
    }, env);
  }

  // F31823
  function make31823(env) {
    return H.capture(function fn31823(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F31824
  function make31824(env) {
    return H.capture(function fn31824(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F31825
  function make31825(env) {
    return H.capture(function fn31825(arg1) {
      const value = env[0];
      const get_isRelayAddressWaiting = value.isRelayAddressWaiting;
      return Reflect.apply(get_isRelayAddressWaiting, value, [arg1]);
    }, env);
  }

  // F31826
  function make31826(env) {
    return H.capture(function fn31826(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F31827
  function make31827(env) {
    return H.capture(function fn31827(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[0];
      if (r0) {
        r2 = arg1;
        r1 = env.p;
        r1 = r1[10];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31828
  function make31828(env) {
    return H.capture(function fn31828() {
      env[0] = false;
      return void 0;
    }, env);
  }

  // F31829
  function make31829(env) {
    return H.capture(function fn31829(arg1) {
      var r0, r1, r2, r3;
      r1 = env;
      r1 = r1[16];
      if (!(r1)) {
        r3 = arg1;
        r2 = "cloudflare";
        r1 = r3 !== r2;
      }
      return r1;
    }, env);
  }

  // F31830
  function make31830(env) {
    return H.capture(function fn31830() {
      const value = env[2];
      value();
      return void 0;
    }, env);
  }

  // F31831
  function make31831(env) {
    return H.capture(function fn31831() {
      env[0] = false;
      const get_p = env.p;
      const value = get_p[31];
      value.current = null;
      return void 0;
    }, env);
  }

  // F31832 · refresh
  function make31832(env) {
    return H.capture(function refresh() {
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[20];
      const value5 = value2(value4);
      const value6 = value3[19];
      const get_paths = value3.paths;
      const value7 = value5(value6, get_paths);
      const get_then = value7.then;
      const value8 = make36581(void 0);
      const value9 = Reflect.apply(get_then, value7, [value8]);
      const get_then2 = value9.then;
      const value10 = make36582(env);
      const value11 = Reflect.apply(get_then2, value9, [value10]);
      const get_catch = value11.catch;
      const value12 = make36583(void 0);
      Reflect.apply(get_catch, value11, [value12]);
      return void 0;
    }, env);
  }

  // F31833
  function make31833(env) {
    return H.capture(function fn31833() {
      env[0] = false;
      const value = env[1];
      value();
      return void 0;
    }, env);
  }

  // F31834
  function make31834(env) {
    return H.capture(function fn31834() {
      const value = env[41];
      const get_current = value.current;
      const value2 = get_current + 1;
      value.current = value2;
      const value3 = env[42];
      value3.current = false;
      return void 0;
    }, env);
  }

  // F31835
  function make31835(env) {
    return H.capture(function fn31835(arg1) {
      var r0, r1, r2, r3, r4;
      r4 = arg1;
      r3 = r4.mode;
      r2 = "p2p";
      r1 = true;
      if (!(r3 === r2)) {
        r2 = r4.available;
        if (!(r2)) {
          r3 = env;
          r4 = r4.mode;
          r3 = r3[50];
          r2 = r4 === r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F31836
  function make31836(env) {
    return H.capture(function fn31836(arg1) {
      const get_mode = arg1.mode;
      const value = env[50];
      return get_mode === value;
    }, env);
  }

  // F31837
  function make31837(env) {
    return H.capture(function fn31837(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.route;
      r3 = "custom";
      r0 = r4 === r3;
      if (r0) {
        r3 = r2.url;
        if (!(r3)) {
          r3 = "";
        }
        r2 = env;
        r2 = r2[1];
        if (!(r2)) {
          r2 = "";
        }
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F31838
  function make31838(env) {
    return H.capture(function fn31838(arg1) {
      const get_route = arg1.route;
      const value = env[0];
      return get_route === value;
    }, env);
  }

  // F31839
  function make31839(env) {
    return H.capture(function fn31839() {
      const value = env[65];
      value.current = false;
      return void 0;
    }, env);
  }

  // F31840 · ?anon_0_
  function make31840(env) {
    return H.capture(function fn31840() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 706; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 669; continue; }
              handler = 658;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 513; continue; }
              r5 = 1;
              if (r5 === r7) { block = 426; continue; }
              if (r4 === r7) { block = 216; continue; }
              if (r6 === r7) { block = 119; continue; }
              if (r3 === r5) { block = 110; continue; }
              if (!(r3 === r4)) { block = 284; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 110:
              handler = 658;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 119:
              handler = 658;
              if (r3 === r5) { block = 207; continue; }
              if (r3 === r4) { block = 188; continue; }
              r7 = r1[0];
              r8 = r0.openPermissionSettings;
              r7[2] = r8;
              r9 = r7[2];
              r8 = "app-details";
              r7 = void 0;
              r8 = Reflect.apply(r9, r7, [r8]);
              r7 = 4;
              r1[2] = r7;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 188:
              handler = 658;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 207:
              handler = 658;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 216:
              handler = 658;
              if (r3 === r5) { block = 417; continue; }
              if (r3 === r4) { block = 398; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r9 = r7[1];
              r8 = "unsupported";
              if (r9 === r8) { block = 379; continue; }
              r8 = r1[1];
              r9 = r8[34];
              r8 = r7[1];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r8 = r7[1];
              r7 = "denied";
              if (r8 === r7) { block = 303; continue; }
            case 284:
              handler = 658;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 303:
              handler = 658;
              r7 = r1[1];
              r7 = r7.p;
              r9 = r7[0];
              r8 = r7[1];
              r8 = r8[20];
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = r7[1];
              r8 = r8[25];
              r7 = r7[1];
              r7 = r7.paths;
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r6;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 379:
              handler = 658;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 398:
              handler = 658;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 417:
              handler = 658;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 426:
              handler = 658;
              if (r3 === r5) { block = 504; continue; }
              if (r3 === r4) { block = 485; continue; }
              r7 = r1[0];
              r8 = r0.ensureLocalNetworkPermission;
              r7[0] = r8;
              r8 = r7[0];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 485:
              handler = 658;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 504:
              handler = 658;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 513:
              handler = 658;
              r5 = 1;
              if (r3 === r5) { block = 649; continue; }
              if (r3 === r4) { block = 630; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = H.scope(null);
              r1[0] = r8;
              r10 = void 0;
              r8[0] = r10;
              r8[1] = r10;
              r8[2] = r10;
              r7 = r7.p;
              r9 = r7[0];
              r8 = r7[1];
              r8 = r8[20];
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = r7[1];
              r8 = r8[19];
              r7 = r7[1];
              r7 = r7.paths;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 630:
              handler = 658;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 649:
              handler = 658;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 658:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 669:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 704; continue; }
              if (r3 === r4) { block = 692; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 692:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 704:
              handler = -1;
              throw r0;
            case 706:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F31841
  function make31841(env) {
    return H.capture(function fn31841(arg1) {
      const value = env[17];
      const get_includes = value.includes;
      const get_route = arg1.route;
      return Reflect.apply(get_includes, value, [get_route]);
    }, env);
  }

  // F31842
  function make31842(env) {
    return H.capture(function fn31842(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.state;
      r3 = "reachable";
      r0 = r4 === r3;
      if (r0) {
        r2 = r2.latencyMs;
        r0 = typeof r2 === "number";
      }
      return r0;
    }, env);
  }

  // F31843
  function make31843(env) {
    return H.capture(function fn31843(arg1, arg2) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r3 = r2.latencyMs;
      r1 = null;
      if (!(!(r3 == r1))) {
        r3 = 0;
      }
      r2 = arg2;
      r2 = r2.latencyMs;
      if (!(!(r2 == r1))) {
        r2 = 0;
      }
      r2 = r3 - r2;
      return r2;
    }, env);
  }

  // F31844 · onPress
  function make31844(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r5 = r1[0];
      r1 = r5.available;
      if (r1) {
        r1 = r5.available;
        if (r1) {
          r1 = env.p;
          r3 = r5.mode;
          r2 = r1[50];
          if (!(r3 === r2)) {
            r2 = r1[4];
            r3 = r5.mode;
            r2.channelMode = r3;
            r0 = void 0;
            r2.customRouteUrl = r0;
            r3 = r1[32];
            r2 = r5.mode;
            r2 = Reflect.apply(r3, r0, [r2]);
            r3 = r1[33];
            r2 = "";
            r2 = Reflect.apply(r3, r0, [r2]);
            r3 = r1[8];
            r2 = make31823(r0);
            r2 = Reflect.apply(r3, r0, [r2]);
            r3 = r1[62];
            r4 = r1[1];
            r2 = null;
            if (r4) {
              r4 = {mode: null};
              r5 = r5.mode;
              r4.mode = r5;
              r2 = r4;
            }
            r3.current = r2;
            r1 = r1[66];
            r1 = Reflect.apply(r1, r0, []);
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31845 · onPress
  function make31845(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r1 = r1[0];
            r2 = r1.url;
            r3 = "";
            r5 = r3;
            if (!(typeof r2 === "string")) { block = 41; continue; }
            r2 = r1.url;
            r1 = r2.trim;
            r5 = Reflect.apply(r1, r2, []);
          case 41:
            if (!r5) { block = 176; continue; }
            r1 = env.p;
            r2 = r1[50];
            r4 = "custom";
            if (!(r2 === r4)) { block = 82; continue; }
            r2 = r1[4];
            r2 = r2.customRouteUrl;
            if (r2) { block = 78; continue; }
            r2 = r3;
          case 78:
            if (r2 === r5) { block = 176; continue; }
          case 82:
            r2 = r1[4];
            r2.channelMode = r4;
            r2.customRouteUrl = r5;
            r2 = r1[32];
            r0 = void 0;
            r2 = Reflect.apply(r2, r0, [r4]);
            r2 = r1[33];
            r2 = Reflect.apply(r2, r0, [r3]);
            r3 = r1[8];
            r2 = make31824(r0);
            r2 = Reflect.apply(r3, r0, [r2]);
            r3 = r1[62];
            r4 = r1[1];
            r2 = null;
            if (!r4) { block = 162; continue; }
            r4 = {mode: "custom", customRouteUrl: null};
            r4.customRouteUrl = r5;
            r2 = r4;
          case 162:
            r3.current = r2;
            r1 = r1[66];
            r1 = Reflect.apply(r1, r0, []);
          case 176:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F31846
  function make31846(env) {
    return H.capture(function fn31846(arg1) {
      const get_route = arg1.route;
      const value = env[0];
      return get_route === value;
    }, env);
  }

  // F31847
  function make31847(env) {
    return H.capture(function fn31847(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.route;
      r3 = "custom";
      r0 = r4 === r3;
      if (r0) {
        r3 = r2.url;
        if (!(r3)) {
          r3 = "";
        }
        r2 = env;
        r2 = r2[0];
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F36576
  function make36576(env) {
    return H.capture(function fn36576() {
      const value = env[1];
      const get_current = value.current;
      return Reflect.apply(get_current, value, []);
    }, env);
  }

  // F36577 · ?anon_0_
  function make36577(env) {
    return H.capture(function fn36577(arg1) {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1402; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = 4;
              r13 = false;
              r12 = true;
              r11 = "";
              r10 = null;
              r9 = env.p;
              r8 = "devices.network.testFailed";
              if (r17 === r7) { block = 1368; continue; }
            case 66:
              handler = 1320;
              r2 = r4;
              r1[6] = r4;
              r17 = r1[5];
              if (r16 === r17) { block = 735; continue; }
              if (r5 === r17) { block = 659; continue; }
              if (r4 === r17) { block = 465; continue; }
              if (r7 === r17) { block = 214; continue; }
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 119; continue; }
              r1[4] = r5;
              block = 573; continue;
            case 119:
              handler = 1320;
              r1[4] = r16;
              r18 = r1[1];
              r17 = r1[2];
              r18 = r18[1];
              r17 = r17[41];
              r17 = r17.current;
              if (!(r18 === r17)) { block = 186; continue; }
              r17 = r1[1];
              r18 = r1[2];
              r18 = r18[42];
              r18.current = r13;
              r17 = r17[0];
              if (r17) { block = 186; continue; }
              r17 = r1[2];
              r17 = r17[36];
              r17 = Reflect.apply(r17, r15, [r13]);
            case 186:
              handler = 1320;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 205:
              handler = 1320;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 214:
              handler = 1320;
              if (r3 === r5) { block = 456; continue; }
              if (r3 === r4) { block = 370; continue; }
              r17 = r1[1];
              r17[4] = r0;
              r17 = r17[3];
              r17 = Reflect.apply(r17, r15, []);
              if (r17) { block = 333; continue; }
              r1[4] = r16;
              r18 = r1[1];
              r17 = r1[2];
              r18 = r18[1];
              r17 = r17[41];
              r17 = r17.current;
              if (!(r18 === r17)) { block = 314; continue; }
              r17 = r1[1];
              r18 = r1[2];
              r18 = r18[42];
              r18.current = r13;
              r17 = r17[0];
              if (r17) { block = 314; continue; }
              r17 = r1[2];
              r17 = r17[36];
              r17 = Reflect.apply(r17, r15, [r13]);
            case 314:
              handler = 1320;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 333:
              handler = 1320;
              r17 = r1[1];
              r18 = r17[4];
              if (!r18) { block = 1071; continue; }
              r18 = r1[2];
              r18 = r18[4];
              r17 = r17[4];
              r18.tcpBaseUrl = r17;
              block = 1071; continue;
            case 370:
              handler = 1320;
              r1[4] = r16;
              r18 = r1[1];
              r17 = r1[2];
              r18 = r18[1];
              r17 = r17[41];
              r17 = r17.current;
              if (!(r18 === r17)) { block = 437; continue; }
              r17 = r1[1];
              r18 = r1[2];
              r18 = r18[42];
              r18.current = r13;
              r17 = r17[0];
              if (r17) { block = 437; continue; }
              r17 = r1[2];
              r17 = r17[36];
              r17 = Reflect.apply(r17, r15, [r13]);
            case 437:
              handler = 1320;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 456:
              handler = 1320;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 465:
              handler = 1320;
              r17 = r1[1];
              r18 = r1[3];
              r6 = r18;
              r1[4] = r5;
              r17[5] = r18;
              r17 = r17[3];
              r17 = Reflect.apply(r17, r15, []);
              if (!r17) { block = 573; continue; }
              r21 = r1[1];
              r20 = r1[2];
              r18 = r20[33];
              r19 = r20[3];
              r17 = {message: null};
              r22 = r20.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[24];
              r22 = Reflect.apply(r23, r15, [r22]);
              r22 = r22.errMsg;
              r21 = r21[5];
              r20 = r20[3];
              r20 = Reflect.apply(r22, r15, [r21, r20]);
              r17.message = r20;
              r17 = Reflect.apply(r19, r15, [r8, r17]);
              r17 = Reflect.apply(r18, r15, [r17]);
            case 573:
              handler = 1320;
              r1[4] = r16;
              r18 = r1[1];
              r17 = r1[2];
              r18 = r18[1];
              r17 = r17[41];
              r17 = r17.current;
              if (!(r18 === r17)) { block = 640; continue; }
              r17 = r1[1];
              r18 = r1[2];
              r18 = r18[42];
              r18.current = r13;
              r17 = r17[0];
              if (r17) { block = 640; continue; }
              r17 = r1[2];
              r17 = r17[36];
              r17 = Reflect.apply(r17, r15, [r13]);
            case 640:
              handler = 1320;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 659:
              handler = 1320;
              r19 = r1[1];
              r18 = r1[2];
              r17 = r1[3];
              r6 = r17;
              r1[4] = r16;
              r19 = r19[1];
              r18 = r18[41];
              r18 = r18.current;
              if (!(r19 === r18)) { block = 733; continue; }
              r18 = r1[1];
              r19 = r1[2];
              r19 = r19[42];
              r19.current = r13;
              r18 = r18[0];
              if (r18) { block = 733; continue; }
              r18 = r1[2];
              r18 = r18[36];
              r18 = Reflect.apply(r18, r15, [r13]);
            case 733:
              handler = 1320;
              throw r17;
            case 735:
              handler = 1320;
              if (r3 === r5) { block = 1311; continue; }
              if (r3 === r4) { block = 1292; continue; }
              r1[2] = r9;
              r19 = H.scope(r9);
              r1[1] = r19;
              r18 = r1[0];
              r19[0] = r15;
              r19[1] = r15;
              r19[2] = r15;
              r19[3] = r15;
              r19[4] = r15;
              r17 = r9[42];
              r17 = r17.current;
              if (r17) { block = 1273; continue; }
              r17 = r9[54];
              if (!r17) { block = 1273; continue; }
              r20 = r18 == r10;
              r17 = void 0;
              if (r20) { block = 828; continue; }
              r17 = r18.silent;
            case 828:
              handler = 1320;
              r17 = r17 === r12;
              r19[0] = r17;
              r20 = r9[41];
              r18 = r20.current;
              r18 = H.inc(r18);
              r20.current = r18;
              r19[1] = r18;
              r18 = r9[43];
              r18 = Reflect.apply(r18, r15, []);
              r19[2] = r18;
              r18 = make38276(r19);
              r19[3] = r18;
              r18 = r9[42];
              r18.current = r12;
              if (r17) { block = 941; continue; }
              r17 = r9[36];
              r17 = Reflect.apply(r17, r15, [r12]);
              r17 = r9[33];
              r17 = Reflect.apply(r17, r15, [r11]);
              r18 = r9[38];
              r17 = [];
              r17 = Reflect.apply(r18, r15, [r17]);
              r17 = r9[39];
              r17 = Reflect.apply(r17, r15, [r10]);
              r17 = r9[40];
              r17 = Reflect.apply(r17, r15, [r13]);
            case 941:
              handler = 1320;
              r1[4] = r4;
              r17 = r9[4];
              r17 = r17.tcpBaseUrl;
              if (r17) { block = 1071; continue; }
              r17 = r9[4];
              r17 = r17.tcpTarget;
              if (!r17) { block = 1071; continue; }
              r17 = r9.p;
              r19 = r17[0];
              r18 = r17[1];
              r18 = r18[22];
              r18 = Reflect.apply(r19, r15, [r18]);
              r19 = r18.parseTcpTarget;
              r18 = r9[4];
              r18 = r18.tcpTarget;
              r18 = Reflect.apply(r19, r15, [r18]);
              if (!r18) { block = 1071; continue; }
              r19 = r17[0];
              r17 = r17[1];
              r17 = r17[22];
              r17 = Reflect.apply(r19, r15, [r17]);
              r17 = r17.tcpChannelBase;
              r18 = Reflect.apply(r17, r15, [r18]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1071:
              handler = 1320;
              r17 = r1[1];
              r17 = r17[3];
              r17 = Reflect.apply(r17, r15, []);
              if (r17) { block = 1172; continue; }
              r1[4] = r16;
              r18 = r1[1];
              r17 = r1[2];
              r18 = r18[1];
              r17 = r17[41];
              r17 = r17.current;
              if (!(r18 === r17)) { block = 1153; continue; }
              r17 = r1[1];
              r18 = r1[2];
              r18 = r18[42];
              r18.current = r13;
              r17 = r17[0];
              if (r17) { block = 1153; continue; }
              r17 = r1[2];
              r17 = r17[36];
              r17 = Reflect.apply(r17, r15, [r13]);
            case 1153:
              handler = 1320;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 1172:
              handler = 1320;
              r21 = r1[1];
              r17 = r1[2];
              r18 = r17.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[23];
              r18 = Reflect.apply(r19, r15, [r18]);
              r20 = r18.testDeviceRoutes;
              r19 = r17[0];
              r18 = r17[3];
              r17 = {onRoute: null, onDevice: null};
              r22 = make38277(r21);
              r17.onRoute = r22;
              r21 = make38278(r21);
              r17.onDevice = r21;
              r18 = Reflect.apply(r20, r15, [r19, r18, r17]);
              r1[5] = r14;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1273:
              handler = 1320;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 1292:
              handler = 1320;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1311:
              handler = 1320;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 1320:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[3] = r17;
              r17 = r1[4];
              if (r16 === r17) { block = 1359; continue; }
              if (r5 === r17) { block = 1350; continue; }
              r1[5] = r4;
              block = 66; continue;
            case 1350:
              handler = -1;
              r1[5] = r5;
              block = 66; continue;
            case 1359:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 1368:
              handler = -1;
              if (r3 === r5) { block = 1400; continue; }
              if (r3 === r4) { block = 1388; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1388:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1400:
              handler = -1;
              throw r0;
            case 1402:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F36578 · ?anon_0_
  function make36578(env) {
    return H.capture(function fn36578() {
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
              if (r0 === r4) { block = 876; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = null;
              r13 = true;
              r12 = void 0;
              r11 = env.p;
              r10 = false;
              r9 = "devices.network.saveFailed";
              r8 = "custom";
              if (r16 === r7) { block = 842; continue; }
            case 63:
              handler = 794;
              r2 = r4;
              r1[5] = r4;
              r16 = r1[4];
              if (r15 === r16) { block = 569; continue; }
              if (r5 === r16) { block = 542; continue; }
              if (r4 === r16) { block = 302; continue; }
              if (r3 === r5) { block = 293; continue; }
              if (r3 === r4) { block = 256; continue; }
              r16 = r1[0];
              r17 = r1[1];
              r19 = r17[63];
              r18 = r16[0];
              r18 = r18.mode;
              r19.current = r18;
              r17 = r17[64];
              r16 = r16[0];
              r18 = r16.mode;
              r16 = void 0;
              if (!(r18 === r8)) { block = 169; continue; }
              r18 = r1[0];
              r18 = r18[0];
              r16 = r18.customRouteUrl;
            case 169:
              handler = 794;
              r17.current = r16;
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16[61];
              r16.current = r10;
              r16 = r1[1];
              r16 = r16[65];
              r16 = r16.current;
              if (!r16) { block = 237; continue; }
              r16 = r1[1];
              r16 = r16[62];
              r16 = r16.current;
              if (!r16) { block = 237; continue; }
              r16 = r1[1];
              r16 = r16[66];
              r16 = Reflect.apply(r16, r12, []);
            case 237:
              handler = 794;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 256:
              handler = 794;
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16[61];
              r16.current = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 293:
              handler = 794;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 302:
              handler = 794;
              r17 = r1[0];
              r16 = r1[1];
              r18 = r1[2];
              r6 = r18;
              r1[3] = r5;
              r17[3] = r18;
              r18 = r16[4];
              r19 = r17[1];
              r18.channelMode = r19;
              r17 = r17[2];
              r18.customRouteUrl = r17;
              r17 = r16[62];
              r17.current = r14;
              r16 = r16[65];
              r16 = r16.current;
              if (r16) { block = 408; continue; }
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16[61];
              r16.current = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 408:
              handler = 794;
              r19 = r1[0];
              r20 = r1[1];
              r16 = r20[32];
              r16 = Reflect.apply(r16, r12, [r14]);
              r17 = r20[8];
              r16 = make38279(r12);
              r16 = Reflect.apply(r17, r12, [r16]);
              r17 = r20[33];
              r18 = r20[3];
              r16 = {message: null};
              r20 = r20.p;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[24];
              r20 = Reflect.apply(r21, r12, [r20]);
              r20 = r20.errMsg;
              r19 = r19[3];
              r19 = Reflect.apply(r20, r12, [r19, r18]);
              r16.message = r19;
              r16 = Reflect.apply(r18, r12, [r9, r16]);
              r16 = Reflect.apply(r17, r12, [r16]);
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16[61];
              r16.current = r10;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 542:
              handler = 794;
              r17 = r1[1];
              r16 = r1[2];
              r6 = r16;
              r1[3] = r15;
              r17 = r17[61];
              r17.current = r10;
              throw r16;
            case 569:
              handler = 794;
              if (r3 === r5) { block = 785; continue; }
              if (r3 === r4) { block = 766; continue; }
              r1[1] = r11;
              r18 = H.scope(null);
              r1[0] = r18;
              r18[0] = r12;
              r18[1] = r12;
              r18[2] = r12;
              r16 = r11[1];
              if (!r16) { block = 747; continue; }
              r17 = r11[61];
              r17 = r17.current;
              if (r17) { block = 747; continue; }
              r17 = r11[62];
              r17 = r17.current;
              r18[0] = r17;
              if (r17) { block = 666; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 666:
              handler = 794;
              r17 = r11[62];
              r17.current = r14;
              r17 = r11[63];
              r17 = r17.current;
              r18[1] = r17;
              r17 = r11[64];
              r17 = r17.current;
              r18[2] = r17;
              r17 = r11[61];
              r17.current = r13;
              r1[3] = r4;
              r17 = Reflect.apply(r16, r12, []);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 747:
              handler = 794;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 766:
              handler = 794;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 785:
              handler = 794;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 794:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[2] = r16;
              r16 = r1[3];
              if (r15 === r16) { block = 833; continue; }
              if (r5 === r16) { block = 824; continue; }
              r1[4] = r4;
              block = 63; continue;
            case 824:
              handler = -1;
              r1[4] = r5;
              block = 63; continue;
            case 833:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 842:
              handler = -1;
              if (r3 === r5) { block = 874; continue; }
              if (r3 === r4) { block = 862; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 862:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 874:
              handler = -1;
              throw r0;
            case 876:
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

  // F36579
  function make36579(env) {
    return H.capture(function fn36579() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38280(scope));
    }, env);
  }

  // F36580 · read
  function make36580(env) {
    return H.capture(function read() {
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

  // F36581
  function make36581(env) {
    return H.capture(function fn36581(arg1) {
      const get_getLocalNetworkPermissionState = arg1.getLocalNetworkPermissionState;
      return get_getLocalNetworkPermissionState();
    }, env);
  }

  // F36582
  function make36582(env) {
    return H.capture(function fn36582(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[0];
      if (r0) {
        r2 = arg1;
        r1 = env.p;
        r1 = r1[34];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36583
  function make36583(env) {
    return H.capture(function fn36583() {
      return void 0;
    }, env);
  }

  // F38276 · current
  function make38276(env) {
    return H.capture(function current() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r5 = r3[1];
      r2 = env.p;
      r4 = r2[41];
      r4 = r4.current;
      r0 = r5 === r4;
      if (r0) {
        r3 = r3[2];
        r4 = r2[44];
        r2 = r4.current;
        r2 = Reflect.apply(r2, r4, []);
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F38277 · onRoute
  function make38277(env) {
    return H.capture(function onRoute(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r2 = env.p.p;
      r2 = H.scope(r2);
      r3 = arg1;
      r2[0] = r3;
      r3 = r4[3];
      if (!(typeof r3 === "function")) {
        r7 = "Trying to call a non-function";
        r3 = H.invalid(r7);
      }
      r6 = r4[1];
      r3 = env.p;
      r5 = r3[41];
      r5 = r5.current;
      r0 = r6 === r5;
      if (r0) {
        r5 = r4[2];
        r6 = r3[44];
        r4 = r6.current;
        r4 = Reflect.apply(r4, r6, []);
        r0 = r5 === r4;
      }
      r1 = void 0;
      if (!(r0)) {
        return r1;
      }
      r3 = r3[38];
      r2 = make38904(r2);
      r2 = Reflect.apply(r3, r1, [r2]);
      return r1;
    }, env);
  }

  // F38278 · onDevice
  function make38278(env) {
    return H.capture(function onDevice(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[3];
      if (!(typeof r2 === "function")) {
        r6 = "Trying to call a non-function";
        r2 = H.invalid(r6);
      }
      r5 = r3[1];
      r2 = env.p;
      r4 = r2[41];
      r4 = r4.current;
      r0 = r5 === r4;
      if (r0) {
        r4 = r3[2];
        r5 = r2[44];
        r3 = r5.current;
        r3 = Reflect.apply(r3, r5, []);
        r0 = r4 === r3;
      }
      if (r0) {
        r5 = arg1;
        r4 = arg2;
        r3 = r2[39];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r5]);
        r3 = r2[40];
        r2 = globalThis;
        r2 = H.globalValue("Boolean");
        r2 = Reflect.apply(r2, r0, [r4]);
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38279
  function make38279(env) {
    return H.capture(function fn38279(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F38280 · ?anon_0_
  function make38280(env) {
    return H.capture(function fn38280() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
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
              if (r0 === r4) { block = 855; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r22 = r2;
              r7 = 3;
              r5 = 1;
              r21 = 0;
              r20 = true;
              r19 = void 0;
              r18 = env.p;
              r17 = r18.p;
              r16 = false;
              r15 = "open";
              r14 = "punching";
              r13 = globalThis;
              r12 = "waiting";
              r11 = "unknown";
              r10 = "blocked";
              r9 = "failed";
              r8 = "direct";
              if (r22 === r7) { block = 821; continue; }
            case 89:
              handler = 786;
              r2 = r4;
              r1[5] = r4;
              r22 = r1[4];
              if (r21 === r22) { block = 628; continue; }
              if (r5 === r22) { block = 603; continue; }
              if (r3 === r5) { block = 594; continue; }
              if (r3 === r4) { block = 559; continue; }
              r22 = r1[0];
              r23 = r1[1];
              r22[0] = r0;
              r24 = r23.p;
              r25 = r24[0];
              if (r25) { block = 178; continue; }
              r1[3] = r21;
              r24[1] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r24 = {value: void 0, done: true};
              return r24;
            case 178:
              handler = 786;
              r23 = r23.p.p;
              r24 = r23[25];
              r23 = r22[0];
              r23 = r23.reason;
              r23 = Reflect.apply(r24, r19, [r23]);
              r22 = r22[0];
              r22 = r22.path;
              if (!(r22 === r8)) { block = 263; continue; }
              r22 = r1[1];
              r23 = r22.p.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[18];
              r23 = Reflect.apply(r24, r19, [r23]);
              r23 = r23.p2pRouteReady;
              r22 = r22.p.p;
              r22 = r22[4];
              r22 = Reflect.apply(r23, r19, [r22]);
              if (r22) { block = 488; continue; }
            case 263:
              handler = 786;
              r22 = r1[0];
              r22 = r22[0];
              r22 = r22.path;
              if (r22 === r14) { block = 367; continue; }
              r22 = r1[0];
              r23 = r1[1];
              r23 = r23.p.p;
              r24 = r23[29];
              r24.current = r21;
              r24 = r23[28];
              r24 = Reflect.apply(r24, r19, [r16]);
              r23 = r23[24];
              r22 = r22[0];
              r24 = r22.path;
              r22 = r10;
              if (r24 === r9) { block = 357; continue; }
              r24 = r1[0];
              r24 = r24[0];
              r25 = r24.path;
              r24 = r11;
              if (!(r25 === r12)) { block = 354; continue; }
              r24 = r12;
            case 354:
              handler = 786;
              r22 = r24;
            case 357:
              handler = 786;
              r22 = Reflect.apply(r23, r19, [r22]);
              block = 524; continue;
            case 367:
              handler = 786;
              r22 = r1[1];
              r22 = r22.p.p;
              r22 = r22[29];
              r22 = r22.current;
              if (r22) { block = 420; continue; }
              r22 = r1[1];
              r22 = r22.p.p;
              r23 = r22[29];
              r24 = H.globalValue("Date");
              r22 = r24.now;
              r22 = Reflect.apply(r22, r24, []);
              r23.current = r22;
            case 420:
              handler = 786;
              r22 = r1[1];
              r24 = r22.p.p;
              r23 = r24[24];
              r23 = Reflect.apply(r23, r19, [r14]);
              r23 = r24[28];
              r26 = H.globalValue("Date");
              r25 = r26.now;
              r25 = Reflect.apply(r25, r26, []);
              r24 = r24[29];
              r24 = r24.current;
              r24 = r25 - r24;
              r22 = r22.p.p.p;
              r22 = r22[15];
              r22 = r24 >= r22;
              r22 = Reflect.apply(r23, r19, [r22]);
              block = 524; continue;
            case 488:
              handler = 786;
              r22 = r1[1];
              r22 = r22.p.p;
              r23 = r22[29];
              r23.current = r21;
              r23 = r22[28];
              r23 = Reflect.apply(r23, r19, [r16]);
              r22 = r22[24];
              r22 = Reflect.apply(r22, r19, [r15]);
            case 524:
              handler = 786;
              r1[3] = r21;
              r22 = r1[1];
              r22 = r22.p;
              r22[1] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 559:
              handler = 786;
              r1[3] = r21;
              r22 = r1[1];
              r22 = r22.p;
              r22[1] = r16;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 594:
              handler = 786;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 603:
              handler = 786;
              r23 = r1[1];
              r22 = r1[2];
              r6 = r22;
              r1[3] = r21;
              r23 = r23.p;
              r23[1] = r16;
              throw r22;
            case 628:
              handler = 786;
              if (r3 === r5) { block = 777; continue; }
              if (r3 === r4) { block = 758; continue; }
              r1[1] = r18;
              r22 = H.scope(null);
              r1[0] = r22;
              r22[0] = r19;
              r22 = r17[1];
              if (r22) { block = 739; continue; }
              r17[1] = r20;
              r1[3] = r5;
              r22 = r18.p.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[18];
              r22 = Reflect.apply(r23, r19, [r22]);
              r23 = r22.readP2PState;
              r22 = r18.p.p;
              r22 = r22[4];
              r23 = Reflect.apply(r23, r19, [r22]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 739:
              handler = 786;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 758:
              handler = 786;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 777:
              handler = 786;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 786:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[2] = r22;
              r22 = r1[3];
              if (r21 === r22) { block = 812; continue; }
              r1[4] = r5;
              block = 89; continue;
            case 812:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 821:
              handler = -1;
              if (r3 === r5) { block = 853; continue; }
              if (r3 === r4) { block = 841; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 841:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 853:
              handler = -1;
              throw r0;
            case 855:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38904
  function make38904(env) {
    return H.capture(function fn38904(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r0 = null;
      if (!(!(r5 == r0))) {
        r5 = [];
      }
      r2 = env;
      r1 = H.scope(env);
      r4 = r5.filter;
      r3 = make39186(r2);
      r4 = Reflect.apply(r4, r5, [r3]);
      r1[0] = r4;
      r3 = r4.push;
      r2 = r2[0];
      r2 = Reflect.apply(r3, r4, [r2]);
      r2 = env.p;
      r3 = r2[9];
      r2 = r3.flatMap;
      r1 = make39187(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F39186
  function make39186(env) {
    return H.capture(function fn39186(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r4 = arg1;
      r6 = r4.route;
      r3 = env;
      r3 = r3[0];
      r5 = r3.route;
      r0 = r6 === r5;
      if (r0) {
        r6 = r4.route;
        r5 = "custom";
        r1 = r6 !== r5;
        if (!(r1)) {
          r4 = r4.url;
          if (!(r4)) {
            r4 = "";
          }
          r3 = r3.url;
          if (!(r3)) {
            r3 = "";
          }
          r1 = r4 === r3;
        }
        r0 = r1;
      }
      r0 = !r0;
      return r0;
    }, env);
  }

  // F39187
  function make39187(env) {
    return H.capture(function fn39187(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[0];
      const get_filter = value.filter;
      const value2 = make39279(scope);
      return Reflect.apply(get_filter, value, [value2]);
    }, env);
  }

  // F39279
  function make39279(env) {
    return H.capture(function fn39279(arg1) {
      const get_route = arg1.route;
      const value = env[0];
      return get_route === value;
    }, env);
  }

  return make1523(void 0);
};
