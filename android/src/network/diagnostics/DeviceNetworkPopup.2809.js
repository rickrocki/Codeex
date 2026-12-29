// Metro 2809 · DeviceNetworkPopup
module.exports = function(H) {
  // F2810
  function make2810(env) {
    return H.capture(function module2809(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[20] = make18375(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DeviceNetworkPopup = make18374(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[3];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const value16 = {"lan-blocked": "devices.network.whyLanBlocked", "ipv6-blocked": "svc.net.ipv6Hint", "direct-blocked": "svc.net.directUnreachable", "direct-dns": "svc.net.directUnreachable", "tcp-blocked": "svc.net.directUnreachable", "relay-entry": "svc.net.relayUnreachable", "tunnel-downstream": "svc.net.tunnelUnreachable", "cloudflare-blocked": "svc.net.cloudflareUnreachable", "custom-blocked": "svc.net.customUnreachable", "p2p-failed": "svc.net.p2pUnreachable"};
      scope[8] = value16;
      scope[9] = make18376(scope);
      scope[10] = make18377(scope);
      const value17 = {lan: "devices.channel.lan", direct: "devices.channel.direct", ipv6: "devices.network.routeIpv6", relay: "devices.channel.relay", tunnel: "devices.channel.tunnel", p2p: "devices.channel.p2p", tcp: "devices.channel.tcp", cloudflare: "devices.channel.cloudflare", custom: "devices.channel.custom"};
      scope[11] = value17;
      scope[12] = make18378(scope);
      scope[13] = make18379(void 0);
      scope[14] = 72;
      scope[15] = 18;
      scope[16] = 12;
      scope[17] = 32;
      scope[18] = 360;
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const value18 = dependencies[8];
      const imported11 = metroRequire(value18);
      const get_LATENCY_SERIES_WINDOW_MS = imported11.LATENCY_SERIES_WINDOW_MS;
      const value19 = get_LATENCY_SERIES_WINDOW_MS / 60000;
      const value20 = Reflect.apply(get_round, global_Math, [value19]);
      scope[19] = value20;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value21 = {backdrop: null, card: null, scroll: null, scrollContent: null, head: null, headRow: null, statusLine: null, title: null, currentRow: null, dot: null, current: null, chart: null, axisRow: null, axis: null, statRow: null, statCell: null, statLabel: null, statValue: null, footer: null, ledger: null, ledgerTitle: null, ledgerRow: null, ledgerTime: null, ledgerChannel: null, measuring: null, restartNote: null, healthNote: null, healthTitle: null, healthBtn: null, healthBtnText: null, restartTitle: null, restartBody: null};
      const value22 = {flex: 1, alignItems: "center", justifyContent: "center", padding: 32};
      value21.backdrop = value22;
      const value23 = {borderRadius: 16, borderCurve: "continuous", overflow: "hidden", paddingHorizontal: 20, paddingTop: 18, paddingBottom: 12};
      value21.card = value23;
      const value24 = {flexShrink: 1, flexGrow: 0};
      value21.scroll = value24;
      const value25 = {flexGrow: 0, flexShrink: 0};
      value21.scrollContent = value25;
      const value26 = {flexShrink: 0};
      value21.head = value26;
      const value27 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8};
      value21.headRow = value27;
      const value28 = {fontSize: 12, fontWeight: "700", lineHeight: 17, marginTop: 4};
      value21.statusLine = value28;
      const value29 = {fontSize: 15, fontWeight: "700", flexShrink: 1, minWidth: 0};
      value21.title = value29;
      const value30 = {flexDirection: "row", alignItems: "center", flexShrink: 0, gap: 5, maxWidth: "55%"};
      value21.currentRow = value30;
      const value31 = {width: 8, height: 8, borderRadius: 4};
      value21.dot = value31;
      const value32 = {fontSize: 13, fontWeight: "600"};
      value21.current = value32;
      const value33 = {marginTop: 12, borderBottomWidth: null, justifyContent: "flex-end"};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value33.borderBottomWidth = get_hairlineWidth;
      value21.chart = value33;
      const value34 = {flexDirection: "row", justifyContent: "space-between", marginTop: 4};
      value21.axisRow = value34;
      const value35 = {fontSize: 10};
      value21.axis = value35;
      const value36 = {flexDirection: "row", marginTop: 12, gap: 8};
      value21.statRow = value36;
      const value37 = {flex: 1, alignItems: "center"};
      value21.statCell = value37;
      const value38 = {fontSize: 11};
      value21.statLabel = value38;
      const value39 = {fontSize: 15, fontWeight: "700", marginTop: 2};
      value21.statValue = value39;
      const value40 = {fontSize: 12, marginTop: 10, textAlign: "center"};
      value21.footer = value40;
      const value41 = {marginTop: 12};
      value21.ledger = value41;
      const value42 = {fontSize: 11, marginBottom: 4};
      value21.ledgerTitle = value42;
      const value43 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 1};
      value21.ledgerRow = value43;
      const value44 = {fontSize: 11};
      value21.ledgerTime = value44;
      const value45 = {fontSize: 12, fontWeight: "600", flexShrink: 1, minWidth: 0, marginLeft: 8};
      value21.ledgerChannel = value45;
      const value46 = {fontSize: 13, marginTop: 16, textAlign: "center"};
      value21.measuring = value46;
      const value47 = {marginTop: 12, paddingTop: 8, borderTopWidth: null};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value47.borderTopWidth = get_hairlineWidth2;
      value21.restartNote = value47;
      const value48 = {marginTop: 12, paddingTop: 8, borderTopWidth: null};
      const get_StyleSheet4 = imported3.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value48.borderTopWidth = get_hairlineWidth3;
      value21.healthNote = value48;
      const value49 = {fontSize: 12, fontWeight: "700", lineHeight: 17};
      value21.healthTitle = value49;
      const value50 = {marginTop: 8, alignSelf: "flex-end", paddingHorizontal: 12, paddingVertical: 6, borderWidth: null, borderRadius: 8};
      const get_StyleSheet5 = imported3.StyleSheet;
      const get_hairlineWidth4 = get_StyleSheet5.hairlineWidth;
      value50.borderWidth = get_hairlineWidth4;
      value21.healthBtn = value50;
      const value51 = {fontSize: 12, fontWeight: "600"};
      value21.healthBtnText = value51;
      const value52 = {fontSize: 12, fontWeight: "700"};
      value21.restartTitle = value52;
      const value53 = {fontSize: 11, marginTop: 3, lineHeight: 15};
      value21.restartBody = value53;
      const value54 = Reflect.apply(get_create, get_StyleSheet, [value21]);
      scope[21] = value54;
      return void 0;
    }, env);
  }

  // F18374 · DeviceNetworkPopup
  function make18374(env) {
    return H.capture(function DeviceNetworkPopup(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r35 = H.scope(env);
            r8 = arg1;
            r33 = r9[0];
            r32 = r9[1];
            r10 = r32[9];
            r5 = void 0;
            r10 = Reflect.apply(r33, r5, [r10]);
            r10 = r10.c;
            r0 = 159;
            r10 = Reflect.apply(r10, r5, [r0]);
            r11 = r8.visible;
            r35[0] = r11;
            r29 = r8.deviceId;
            r35[1] = r29;
            r26 = r8.deviceName;
            r35[2] = r26;
            r30 = r8.channelLabel;
            r35[3] = r30;
            r25 = r8.online;
            r23 = r8.credentialState;
            r13 = r8.onClose;
            r35[4] = r13;
            r31 = r8.api;
            r8 = r32[10];
            r8 = Reflect.apply(r33, r5, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r5, []);
            r38 = r8.colors;
            r35[5] = r38;
            r8 = r32[11];
            r8 = Reflect.apply(r33, r5, [r8]);
            r8 = r8.useT;
            r37 = Reflect.apply(r8, r5, []);
            r35[6] = r37;
            r8 = r32[12];
            r8 = Reflect.apply(r33, r5, [r8]);
            r8 = r8.useSafeAreaInsets;
            r8 = Reflect.apply(r8, r5, []);
            r12 = r32[13];
            r12 = Reflect.apply(r33, r5, [r12]);
            r12 = r12.useDeviceNeedsRestart;
            r22 = Reflect.apply(r12, r5, [r29]);
            r12 = r32[14];
            r12 = Reflect.apply(r33, r5, [r12]);
            r12 = r12.useDeviceServiceDown;
            r21 = Reflect.apply(r12, r5, [r29]);
            r12 = r25;
            if (!r12) { block = 223; continue; }
            r12 = !r23;
          case 223:
            r35[7] = r12;
            r14 = r32[15];
            r14 = Reflect.apply(r33, r5, [r14]);
            r14 = r14.useNetworkHealthVerdict;
            r28 = Reflect.apply(r14, r5, [r29]);
            r35[8] = r28;
            r14 = r32[16];
            r14 = Reflect.apply(r33, r5, [r14]);
            r14 = r14.useWindowSize;
            r14 = Reflect.apply(r14, r5, []);
            r19 = r14.width;
            r17 = r14.height;
            r36 = globalThis;
            r16 = H.globalValue("Math");
            r15 = r16.min;
            r6 = r9[18];
            r18 = H.globalValue("Math");
            r14 = r18.max;
            r1 = 64;
            r4 = r19 - r1;
            r0 = 220;
            r14 = Reflect.apply(r14, r18, [r0, r4]);
            r19 = Reflect.apply(r15, r16, [r6, r14]);
            r15 = H.globalValue("Math");
            r14 = r15.max;
            r16 = r8.top;
            r17 = r17 - r16;
            r16 = r8.bottom;
            r16 = r17 - r16;
            r0 = r16 - r1;
            r4 = 0;
            r44 = Reflect.apply(r14, r15, [r4, r0]);
            r14 = r9[2];
            r15 = r14.useState;
            r16 = Reflect.apply(r15, r5, [r4]);
            r17 = r16;
            r15 = H.begin(r17);
            r16 = r17;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r18 = r15;
            r6 = r18 === r5;
            r20 = void 0;
            if (r6) { block = 413; continue; }
            r20 = r16;
          case 413:
            r35[9] = r20;
            r16 = void 0;
            if (r6) { block = 447; continue; }
            step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
            r18 = r15;
            r7 = r18 === r5;
            r16 = void 0;
            r6 = r7;
            if (r7) { block = 447; continue; }
            r16 = r17;
            r6 = r7;
          case 447:
            r35[10] = r16;
            if (r6) { block = 457; continue; }
            H.close(r15, false);
          case 457:
            r15 = r14.useState;
            r16 = Reflect.apply(r15, r5, [r4]);
            r17 = r16;
            r15 = H.begin(r17);
            r16 = r17;
            step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
            r18 = r15;
            r6 = r18 === r5;
            r41 = void 0;
            if (r6) { block = 495; continue; }
            r41 = r16;
          case 495:
            r16 = void 0;
            if (r6) { block = 525; continue; }
            step = H.next(r15); if (step) { r17 = step.value; } else { r15 = r17 = void 0; };
            r18 = r15;
            r7 = r18 === r5;
            r16 = void 0;
            r6 = r7;
            if (r7) { block = 525; continue; }
            r16 = r17;
            r6 = r7;
          case 525:
            r35[11] = r16;
            if (r6) { block = 535; continue; }
            H.close(r15, false);
          case 535:
            r16 = H.globalValue("Math");
            r15 = r16.max;
            r17 = r44 - r20;
            r6 = r9[15];
            r0 = r17 - r6;
            r6 = r9[16];
            r0 = r0 - r6;
            r27 = Reflect.apply(r15, r16, [r4, r0]);
            r16 = H.globalValue("Math");
            r15 = r16.max;
            r3 = 40;
            r2 = r19 - r3;
            r0 = 120;
            r39 = Reflect.apply(r15, r16, [r0, r2]);
            r15 = r32[17];
            r15 = Reflect.apply(r33, r5, [r15]);
            r15 = r15.useMenuPresence;
            r43 = Reflect.apply(r15, r5, [r11]);
            r15 = r10[0];
            if (!(r15 === r29)) { block = 645; continue; }
            r15 = r10[1];
            if (!(r15 === r11)) { block = 645; continue; }
            r16 = r10[2];
            r15 = r10[3];
            block = 693; continue;
          case 645:
            r17 = make29158(r35);
            r18 = [];
            r18[0] = r11;
            r18[1] = r29;
            r10[r4] = r29;
            r2 = 1;
            r10[r2] = r11;
            r2 = 2;
            r10[r2] = r17;
            r2 = 3;
            r10[r2] = r18;
            r15 = r18;
            r16 = r17;
          case 693:
            r14 = r14.useEffect;
            r14 = Reflect.apply(r14, r5, [r16, r15]);
            r14 = r32[19];
            r14 = Reflect.apply(r33, r5, [r14]);
            r14 = r14.useRouteLatencySamples;
            r15 = Reflect.apply(r14, r5, [r29]);
            r14 = r32[20];
            r14 = Reflect.apply(r33, r5, [r14]);
            r14 = r14.useLiveChannel;
            r18 = Reflect.apply(r14, r5, [r31]);
            r35[12] = r18;
            r14 = r10[4];
            if (!(r14 === r39)) { block = 789; continue; }
            r14 = r10[5];
            if (!(r14 === r15)) { block = 789; continue; }
            r42 = r10[6];
            r40 = r10[7];
            r34 = r10[8];
            r24 = r10[9];
            r17 = r10[10];
            block = 1050; continue;
          case 789:
            r16 = H.globalValue("Date");
            r14 = r16.now;
            r14 = Reflect.apply(r14, r16, []);
            r49 = {fromAt: null, toAt: null};
            r16 = r32[8];
            r16 = Reflect.apply(r33, r5, [r16]);
            r16 = r16.LATENCY_SERIES_WINDOW_MS;
            r16 = r14 - r16;
            r49.fromAt = r16;
            r49.toAt = r14;
            r14 = r32[8];
            r14 = Reflect.apply(r33, r5, [r14]);
            r14 = r14.latencySamplesInWindow;
            r14 = Reflect.apply(r14, r5, [r15, r49]);
            r16 = r32[8];
            r16 = Reflect.apply(r33, r5, [r16]);
            r16 = r16.latencyStats;
            r16 = Reflect.apply(r16, r5, [r14]);
            r45 = r32[8];
            r45 = Reflect.apply(r33, r5, [r45]);
            r45 = r45.latencyFailureRuns;
            r45 = Reflect.apply(r45, r5, [r14]);
            r46 = r32[8];
            r46 = Reflect.apply(r33, r5, [r46]);
            r47 = r46.latencySeriesPath;
            r46 = {};
            r64 = r46;
            r63 = r49;
            r48 = H.spread(r64, r63);
            H.own(r46, "width", r39);
            r6 = r9[14];
            H.own(r46, "height", r6);
            r46 = Reflect.apply(r47, r5, [r14, r46]);
            r47 = r32[8];
            r47 = Reflect.apply(r33, r5, [r47]);
            r48 = r47.latencyFailureTicks;
            r47 = {};
            r64 = r47;
            r63 = r49;
            r49 = H.spread(r64, r63);
            H.own(r47, "width", r39);
            r47 = Reflect.apply(r48, r5, [r14, r47]);
            r2 = 4;
            r10[r2] = r39;
            r2 = 5;
            r10[r2] = r15;
            r2 = 6;
            r10[r2] = r14;
            r2 = 7;
            r10[r2] = r16;
            r2 = 8;
            r10[r2] = r45;
            r2 = 9;
            r10[r2] = r46;
            r2 = 10;
            r10[r2] = r47;
            r17 = r47;
            r24 = r46;
            r34 = r45;
            r40 = r16;
            r42 = r14;
          case 1050:
            r14 = r10[11];
            if (!(r14 === r15)) { block = 1064; continue; }
            r16 = r10[12];
            block = 1127; continue;
          case 1064:
            r14 = r32[8];
            r14 = Reflect.apply(r33, r5, [r14]);
            r14 = r14.channelChanges;
            r45 = Reflect.apply(r14, r5, [r15]);
            r14 = r45.slice;
            r2 = -3;
            r45 = Reflect.apply(r14, r45, [r2]);
            r14 = r45.reverse;
            r14 = Reflect.apply(r14, r45, []);
            r2 = 11;
            r10[r2] = r15;
            r2 = 12;
            r10[r2] = r14;
            r16 = r14;
          case 1127:
            r14 = r10[13];
            if (!(r14 === r42)) { block = 1181; continue; }
            r14 = r10[14];
            if (!(r14 === r40)) { block = 1181; continue; }
            r14 = r10[15];
            if (!(r14 === r34)) { block = 1181; continue; }
            r14 = r10[16];
            if (!(r14 === r24)) { block = 1181; continue; }
            r14 = r10[17];
            if (!(r14 === r17)) { block = 1181; continue; }
            r14 = r10[18];
            if (!(r14 === r16)) { block = 1181; continue; }
            r14 = r10[19];
            block = 1267; continue;
          case 1181:
            r15 = {samples: null, stats: null, outages: null, path: null, ticks: null, ledger: null};
            r15.samples = r42;
            r15.stats = r40;
            r15.outages = r34;
            r15.path = r24;
            r15.ticks = r17;
            r15.ledger = r16;
            r2 = 13;
            r10[r2] = r42;
            r2 = 14;
            r10[r2] = r40;
            r2 = 15;
            r10[r2] = r34;
            r2 = 16;
            r10[r2] = r24;
            r2 = 17;
            r10[r2] = r17;
            r2 = 18;
            r10[r2] = r16;
            r2 = 19;
            r10[r2] = r15;
            r14 = r15;
          case 1267:
            r15 = r43.mounted;
            if (r15) { block = 1280; continue; }
            r6 = null;
            return r6;
          case 1280:
            r15 = r10[20];
            if (!(r15 === r18)) { block = 1308; continue; }
            r16 = r10[21];
            r15 = r14.samples;
            if (!(r16 === r15)) { block = 1308; continue; }
            r15 = r10[22];
            block = 1367; continue;
          case 1308:
            r34 = r14.samples;
            if (r18) { block = 1322; continue; }
            r16 = r34;
            block = 1337; continue;
          case 1322:
            r24 = r34.filter;
            r17 = make29159(r35);
            r16 = Reflect.apply(r24, r34, [r17]);
          case 1337:
            r2 = 20;
            r10[r2] = r18;
            r17 = r14.samples;
            r2 = 21;
            r10[r2] = r17;
            r2 = 22;
            r10[r2] = r16;
            r15 = r16;
          case 1367:
            r16 = r15.length;
            r6 = r16 > r4;
            r24 = void 0;
            if (!r6) { block = 1397; continue; }
            r16 = r15.length;
            r2 = 1;
            r2 = r16 - r2;
            r24 = r15[r2];
          case 1397:
            r6 = null;
            r7 = r24 == r6;
            r17 = void 0;
            if (r7) { block = 1414; continue; }
            r17 = r24.ms;
          case 1414:
            if (!(r17 == r6)) { block = 1420; continue; }
            r17 = void 0;
          case 1420:
            r15 = r10[23];
            if (!(r15 === r17)) { block = 1434; continue; }
            r16 = r10[24];
            block = 1471; continue;
          case 1434:
            r15 = r32[21];
            r15 = Reflect.apply(r33, r5, [r15]);
            r15 = r15.formatLatencyMs;
            r15 = Reflect.apply(r15, r5, [r17]);
            r2 = 23;
            r10[r2] = r17;
            r2 = 24;
            r10[r2] = r15;
            r16 = r15;
          case 1471:
            r15 = r10[25];
            if (!(r15 === r23)) { block = 1501; continue; }
            r15 = r10[26];
            if (!(r15 === r25)) { block = 1501; continue; }
            r15 = r10[27];
            if (!(r15 === r37)) { block = 1501; continue; }
            r17 = r10[28];
            block = 1607; continue;
          case 1501:
            r15 = "unpaired";
            if (r23 === r15) { block = 1567; continue; }
            r15 = "expired";
            if (r23 === r15) { block = 1556; continue; }
            r15 = "revoked";
            if (r23 === r15) { block = 1545; continue; }
            r15 = "";
            if (r25) { block = 1543; continue; }
            r34 = "devices.status.offline";
            r15 = Reflect.apply(r37, r5, [r34]);
          case 1543:
            block = 1554; continue;
          case 1545:
            r34 = "devices.paired.revoked";
            r15 = Reflect.apply(r37, r5, [r34]);
          case 1554:
            block = 1565; continue;
          case 1556:
            r34 = "devices.paired.revokedExpired";
            r15 = Reflect.apply(r37, r5, [r34]);
          case 1565:
            block = 1576; continue;
          case 1567:
            r34 = "devices.status.unpaired";
            r15 = Reflect.apply(r37, r5, [r34]);
          case 1576:
            r2 = 25;
            r10[r2] = r23;
            r2 = 26;
            r10[r2] = r25;
            r2 = 27;
            r10[r2] = r37;
            r2 = 28;
            r10[r2] = r15;
            r17 = r15;
          case 1607:
            r15 = r32[22];
            r15 = Reflect.apply(r33, r5, [r15]);
            r23 = r15.latencyQuality;
            r7 = r24 == r6;
            r15 = void 0;
            if (r7) { block = 1637; continue; }
            r15 = r24.ms;
          case 1637:
            if (!(r15 == r6)) { block = 1643; continue; }
            r15 = void 0;
          case 1643:
            r23 = Reflect.apply(r23, r5, [r15]);
            r15 = "good";
            if (r23 === r15) { block = 1681; continue; }
            r15 = "poor";
            if (r23 === r15) { block = 1673; continue; }
            r34 = r38.textMuted;
            block = 1679; continue;
          case 1673:
            r34 = r38.warn;
          case 1679:
            block = 1687; continue;
          case 1681:
            r34 = r38.success;
          case 1687:
            r15 = r10[29];
            if (!(r15 === r30)) { block = 1709; continue; }
            r15 = r10[30];
            if (!(r15 === r37)) { block = 1709; continue; }
            r40 = r10[31];
            block = 1738; continue;
          case 1709:
            r15 = make29160(r35);
            r2 = 29;
            r10[r2] = r30;
            r2 = 30;
            r10[r2] = r37;
            r2 = 31;
            r10[r2] = r15;
            r40 = r15;
          case 1738:
            r35[13] = r40;
            r15 = r10[32];
            if (!(r15 === r31)) { block = 1783; continue; }
            r15 = r10[33];
            if (!(r15 === r30)) { block = 1783; continue; }
            r15 = r10[34];
            if (!(r15 === r40)) { block = 1783; continue; }
            r15 = r10[35];
            if (!(r15 === r18)) { block = 1783; continue; }
            r23 = r10[36];
            block = 1912; continue;
          case 1783:
            r15 = "lan";
            r24 = void 0;
            if (!(r18 === r15)) { block = 1853; continue; }
            r7 = r31 == r6;
            r15 = void 0;
            if (r7) { block = 1807; continue; }
            r15 = r31.session;
          case 1807:
            r24 = void 0;
            if (!r15) { block = 1853; continue; }
            r15 = r32[22];
            r15 = Reflect.apply(r33, r5, [r15]);
            r45 = r15.sessionDirectKind;
            r42 = r31.session;
            r15 = r32[23];
            r15 = Reflect.apply(r33, r5, [r15]);
            r15 = r15.forwardOriginOf;
            r24 = Reflect.apply(r45, r5, [r42, r15]);
          case 1853:
            r15 = r30;
            if (!r18) { block = 1874; continue; }
            r24 = Reflect.apply(r40, r5, [r18, r24]);
            if (r24) { block = 1871; continue; }
            r24 = r30;
          case 1871:
            r15 = r24;
          case 1874:
            r2 = 32;
            r10[r2] = r31;
            r2 = 33;
            r10[r2] = r30;
            r2 = 34;
            r10[r2] = r40;
            r2 = 35;
            r10[r2] = r18;
            r2 = 36;
            r10[r2] = r15;
            r23 = r15;
          case 1912:
            r35[14] = r23;
            r15 = r10[37];
            if (!(r15 === r16)) { block = 1938; continue; }
            r15 = r10[38];
            if (!(r15 === r23)) { block = 1938; continue; }
            r24 = r10[39];
            block = 2011; continue;
          case 1938:
            r42 = [];
            r42[0] = r23;
            r42[1] = r16;
            r18 = r42.filter;
            r15 = H.globalValue("Boolean");
            r42 = Reflect.apply(r18, r42, [r15]);
            r18 = r42.join;
            r15 = " · ";
            r15 = Reflect.apply(r18, r42, [r15]);
            if (r15) { block = 1987; continue; }
            r15 = "—";
          case 1987:
            r2 = 37;
            r10[r2] = r16;
            r2 = 38;
            r10[r2] = r23;
            r2 = 39;
            r10[r2] = r15;
            r24 = r15;
          case 2011:
            r7 = r9[17];
            r15 = r8.top;
            r18 = r7 + r15;
            r8 = r8.bottom;
            r15 = r7 + r8;
            r8 = r10[40];
            if (!(r8 === r18)) { block = 2055; continue; }
            r8 = r10[41];
            if (!(r8 === r15)) { block = 2055; continue; }
            r16 = r10[42];
            block = 2112; continue;
          case 2055:
            r8 = r9[21];
            r42 = r8.backdrop;
            r8 = [];
            r8[0] = r42;
            r42 = {paddingTop: null, paddingBottom: null};
            r42.paddingTop = r18;
            r42.paddingBottom = r15;
            r8[1] = r42;
            r10[r3] = r18;
            r3 = 41;
            r10[r3] = r15;
            r3 = 42;
            r10[r3] = r8;
            r16 = r8;
          case 2112:
            r15 = r10[43];
            r8 = r43.backdropStyle;
            if (!(r15 === r8)) { block = 2132; continue; }
            r46 = r10[44];
            block = 2188; continue;
          case 2132:
            r8 = r9[3];
            r8 = r8.StyleSheet;
            r15 = r8.absoluteFill;
            r8 = [];
            r8[0] = r15;
            r15 = r43.backdropStyle;
            r8[1] = r15;
            r15 = r43.backdropStyle;
            r3 = 43;
            r10[r3] = r15;
            r3 = 44;
            r10[r3] = r8;
            r46 = r8;
          case 2188:
            r18 = "none";
            r45 = r18;
            if (!r11) { block = 2202; continue; }
            r45 = "auto";
          case 2202:
            r8 = r10[45];
            if (!(r8 === r37)) { block = 2216; continue; }
            r15 = r10[46];
            block = 2242; continue;
          case 2216:
            r8 = "misc.dialog.close";
            r8 = Reflect.apply(r37, r5, [r8]);
            r3 = 45;
            r10[r3] = r37;
            r3 = 46;
            r10[r3] = r8;
            r15 = r8;
          case 2242:
            r8 = r10[47];
            if (!(r8 === r13)) { block = 2264; continue; }
            r8 = r10[48];
            if (!(r8 === r15)) { block = 2264; continue; }
            r42 = r10[49];
            block = 2332; continue;
          case 2264:
            r8 = r9[7];
            r48 = r8.jsx;
            r8 = r32[24];
            r8 = Reflect.apply(r33, r5, [r8]);
            r47 = r8.ModalBackdrop;
            r8 = {onDismiss: null, accessibilityLabel: null};
            r8.onDismiss = r13;
            r8.accessibilityLabel = r15;
            r8 = Reflect.apply(r48, r5, [r47, r8]);
            r3 = 47;
            r10[r3] = r13;
            r3 = 48;
            r10[r3] = r15;
            r3 = 49;
            r10[r3] = r8;
            r42 = r8;
          case 2332:
            r8 = r10[50];
            if (!(r8 === r46)) { block = 2362; continue; }
            r8 = r10[51];
            if (!(r8 === r45)) { block = 2362; continue; }
            r8 = r10[52];
            if (!(r8 === r42)) { block = 2362; continue; }
            r15 = r10[53];
            block = 2444; continue;
          case 2362:
            r8 = r9[7];
            r48 = r8.jsx;
            r8 = r9[4];
            r8 = r8.default;
            r47 = r8.View;
            r8 = {style: null, pointerEvents: null, children: null};
            r8.style = r46;
            r8.pointerEvents = r45;
            r8.children = r42;
            r8 = Reflect.apply(r48, r5, [r47, r8]);
            r3 = 50;
            r10[r3] = r46;
            r3 = 51;
            r10[r3] = r45;
            r3 = 52;
            r10[r3] = r42;
            r3 = 53;
            r10[r3] = r8;
            r15 = r8;
          case 2444:
            r8 = r10[54];
            if (!(r8 === r44)) { block = 2480; continue; }
            r8 = r10[55];
            if (!(r8 === r19)) { block = 2480; continue; }
            r42 = r10[56];
            r8 = r38.menuBg;
            if (!(r42 === r8)) { block = 2480; continue; }
            r42 = r10[57];
            block = 2545; continue;
          case 2480:
            r8 = {width: null, maxHeight: null, backgroundColor: null};
            r8.width = r19;
            r8.maxHeight = r44;
            r45 = r38.menuBg;
            r8.backgroundColor = r45;
            r3 = 54;
            r10[r3] = r44;
            r3 = 55;
            r10[r3] = r19;
            r19 = r38.menuBg;
            r3 = 56;
            r10[r3] = r19;
            r3 = 57;
            r10[r3] = r8;
            r42 = r8;
          case 2545:
            r19 = r10[58];
            r8 = r43.contentStyle;
            if (!(r19 === r8)) { block = 2573; continue; }
            r8 = r10[59];
            if (!(r8 === r42)) { block = 2573; continue; }
            r19 = r10[60];
            block = 2634; continue;
          case 2573:
            r8 = r9[21];
            r44 = r8.card;
            r8 = [];
            r8[0] = r44;
            r8[1] = r42;
            r44 = r43.contentStyle;
            r8[2] = r44;
            r43 = r43.contentStyle;
            r3 = 58;
            r10[r3] = r43;
            r3 = 59;
            r10[r3] = r42;
            r3 = 60;
            r10[r3] = r8;
            r19 = r8;
          case 2634:
            if (!r11) { block = 2641; continue; }
            r18 = "auto";
          case 2641:
            r8 = r10[61];
            if (!(r8 === r20)) { block = 2655; continue; }
            r42 = r10[62];
            block = 2677; continue;
          case 2655:
            r8 = make29161(r35);
            r3 = 61;
            r10[r3] = r20;
            r3 = 62;
            r10[r3] = r8;
            r42 = r8;
          case 2677:
            r20 = r10[63];
            r8 = r38.text;
            if (!(r20 === r8)) { block = 2696; continue; }
            r20 = r10[64];
            block = 2751; continue;
          case 2696:
            r8 = r9[21];
            r43 = r8.title;
            r8 = [];
            r8[0] = r43;
            r43 = {color: null};
            r44 = r38.text;
            r43.color = r44;
            r8[1] = r43;
            r43 = r38.text;
            r3 = 63;
            r10[r3] = r43;
            r10[r1] = r8;
            r20 = r8;
          case 2751:
            r8 = r10[65];
            if (!(r8 === r26)) { block = 2773; continue; }
            r8 = r10[66];
            if (!(r8 === r20)) { block = 2773; continue; }
            r43 = r10[67];
            block = 2839; continue;
          case 2773:
            r8 = r9[7];
            r45 = r8.jsx;
            r8 = r9[6];
            r44 = r8.default;
            r8 = {style: null, accessibilityRole: "header", numberOfLines: 1, ellipsizeMode: "tail", children: null};
            r8.style = r20;
            r8.children = r26;
            r8 = Reflect.apply(r45, r5, [r44, r8]);
            r1 = 65;
            r10[r1] = r26;
            r1 = 66;
            r10[r1] = r20;
            r1 = 67;
            r10[r1] = r8;
            r43 = r8;
          case 2839:
            r20 = r10[68];
            r8 = r38.text;
            if (!(r20 === r8)) { block = 2885; continue; }
            r8 = r10[69];
            if (!(r8 === r24)) { block = 2885; continue; }
            r8 = r10[70];
            if (!(r8 === r34)) { block = 2885; continue; }
            r8 = r10[71];
            if (!(r8 === r12)) { block = 2885; continue; }
            r20 = r10[72];
            block = 3120; continue;
          case 2885:
            r8 = null;
            if (!r12) { block = 3077; continue; }
            r48 = r9[7];
            r46 = r48.jsxs;
            r47 = r9[3];
            r45 = r47.View;
            r44 = {style: null, children: null};
            r51 = r9[21];
            r49 = r51.currentRow;
            r44.style = r49;
            r50 = r48.jsx;
            r49 = r47.View;
            r47 = {style: null};
            r53 = r51.dot;
            r52 = [];
            r52[0] = r53;
            r53 = {backgroundColor: null};
            r53.backgroundColor = r34;
            r52[1] = r53;
            r47.style = r52;
            r49 = Reflect.apply(r50, r5, [r49, r47]);
            r47 = [];
            r47[0] = r49;
            r50 = r48.jsx;
            r48 = r9[6];
            r49 = r48.default;
            r48 = {style: null, numberOfLines: 1, children: null};
            r52 = r51.current;
            r51 = [];
            r51[0] = r52;
            r52 = {color: null};
            r53 = r38.text;
            r52.color = r53;
            r51[1] = r52;
            r48.style = r51;
            r48.children = r24;
            r48 = Reflect.apply(r50, r5, [r49, r48]);
            r47[1] = r48;
            r44.children = r47;
            r8 = Reflect.apply(r46, r5, [r45, r44]);
          case 3077:
            r44 = r38.text;
            r1 = 68;
            r10[r1] = r44;
            r1 = 69;
            r10[r1] = r24;
            r1 = 70;
            r10[r1] = r34;
            r1 = 71;
            r10[r1] = r12;
            r1 = 72;
            r10[r1] = r8;
            r20 = r8;
          case 3120:
            r8 = r10[73];
            if (!(r8 === r43)) { block = 3142; continue; }
            r8 = r10[74];
            if (!(r8 === r20)) { block = 3142; continue; }
            r24 = r10[75];
            block = 3226; continue;
          case 3142:
            r8 = r9[7];
            r45 = r8.jsxs;
            r8 = r9[3];
            r44 = r8.View;
            r8 = {style: null, children: null};
            r46 = r9[21];
            r46 = r46.headRow;
            r8.style = r46;
            r46 = [];
            r46[0] = r43;
            r46[1] = r20;
            r8.children = r46;
            r8 = Reflect.apply(r45, r5, [r44, r8]);
            r1 = 73;
            r10[r1] = r43;
            r1 = 74;
            r10[r1] = r20;
            r1 = 75;
            r10[r1] = r8;
            r24 = r8;
          case 3226:
            r20 = r10[76];
            r8 = r38.danger;
            if (!(r20 === r8)) { block = 3254; continue; }
            r8 = r10[77];
            if (!(r8 === r17)) { block = 3254; continue; }
            r20 = r10[78];
            block = 3369; continue;
          case 3254:
            r8 = null;
            if (!r17) { block = 3339; continue; }
            r43 = r9[7];
            r45 = r43.jsx;
            r43 = r9[6];
            r44 = r43.default;
            r43 = {style: null, accessibilityRole: "alert", children: null};
            r46 = r9[21];
            r47 = r46.statusLine;
            r46 = [];
            r46[0] = r47;
            r47 = {color: null};
            r48 = r38.danger;
            r47.color = r48;
            r46[1] = r47;
            r43.style = r46;
            r43.children = r17;
            r8 = Reflect.apply(r45, r5, [r44, r43]);
          case 3339:
            r43 = r38.danger;
            r1 = 76;
            r10[r1] = r43;
            r1 = 77;
            r10[r1] = r17;
            r1 = 78;
            r10[r1] = r8;
            r20 = r8;
          case 3369:
            r8 = r10[79];
            if (!(r8 === r42)) { block = 3399; continue; }
            r8 = r10[80];
            if (!(r8 === r24)) { block = 3399; continue; }
            r8 = r10[81];
            if (!(r8 === r20)) { block = 3399; continue; }
            r17 = r10[82];
            block = 3498; continue;
          case 3399:
            r8 = r9[7];
            r44 = r8.jsxs;
            r8 = r9[3];
            r43 = r8.View;
            r8 = {style: null, onLayout: null, children: null};
            r45 = r9[21];
            r45 = r45.head;
            r8.style = r45;
            r8.onLayout = r42;
            r45 = [];
            r45[0] = r24;
            r45[1] = r20;
            r8.children = r45;
            r8 = Reflect.apply(r44, r5, [r43, r8]);
            r1 = 79;
            r10[r1] = r42;
            r1 = 80;
            r10[r1] = r24;
            r1 = 81;
            r10[r1] = r20;
            r1 = 82;
            r10[r1] = r8;
            r17 = r8;
          case 3498:
            r7 = r41 > r4;
            r24 = void 0;
            if (!r7) { block = 3524; continue; }
            r20 = H.globalValue("Math");
            r8 = r20.min;
            r24 = Reflect.apply(r8, r20, [r41, r27]);
          case 3524:
            r8 = r10[83];
            if (!(r8 === r27)) { block = 3546; continue; }
            r8 = r10[84];
            if (!(r8 === r24)) { block = 3546; continue; }
            r20 = r10[85];
            block = 3606; continue;
          case 3546:
            r8 = r9[21];
            r41 = r8.scroll;
            r8 = [];
            r8[0] = r41;
            r41 = {maxHeight: null, height: null};
            r41.maxHeight = r27;
            r41.height = r24;
            r8[1] = r41;
            r1 = 83;
            r10[r1] = r27;
            r1 = 84;
            r10[r1] = r24;
            r1 = 85;
            r10[r1] = r8;
            r20 = r8;
          case 3606:
            r24 = r10[86];
            r41 = H.globalValue("Symbol");
            r27 = r41.for;
            r8 = "react.memo_cache_sentinel";
            r8 = Reflect.apply(r27, r41, [r8]);
            if (r24 === r8) { block = 3640; continue; }
            r27 = r10[86];
            block = 3655; continue;
          case 3640:
            r8 = make29162(r35);
            r1 = 86;
            r10[r1] = r8;
            r27 = r8;
          case 3655:
            r24 = r10[87];
            r8 = r38.border;
            if (!(r24 === r8)) { block = 3760; continue; }
            r24 = r10[88];
            r8 = r38.danger;
            if (!(r24 === r8)) { block = 3760; continue; }
            r24 = r10[89];
            r8 = r38.text;
            if (!(r24 === r8)) { block = 3760; continue; }
            r8 = r10[90];
            if (!(r8 === r29)) { block = 3760; continue; }
            r8 = r10[91];
            if (!(r8 === r26)) { block = 3760; continue; }
            r8 = r10[92];
            if (!(r8 === r28)) { block = 3760; continue; }
            r8 = r10[93];
            if (!(r8 === r23)) { block = 3760; continue; }
            r8 = r10[94];
            if (!(r8 === r13)) { block = 3760; continue; }
            r8 = r10[95];
            if (!(r8 === r37)) { block = 3760; continue; }
            r8 = r10[96];
            if (!(r8 === r12)) { block = 3760; continue; }
            r24 = r10[97];
            block = 4339; continue;
          case 3760:
            r7 = r28 == r6;
            r41 = void 0;
            if (r7) { block = 3775; continue; }
            r41 = r28.show;
          case 3775:
            r8 = null;
            if (!r41) { block = 4243; continue; }
            r49 = r9[7];
            r43 = r49.jsxs;
            r45 = r9[3];
            r42 = r45.View;
            r41 = {style: null, children: null};
            r52 = r9[21];
            r46 = r52.healthNote;
            r44 = [];
            r44[0] = r46;
            r46 = {borderColor: null};
            r47 = r38.border;
            r46.borderColor = r47;
            r44[1] = r46;
            r41.style = r44;
            r47 = r49.jsx;
            r48 = r9[6];
            r46 = r48.default;
            r44 = {style: null, accessibilityRole: "alert", children: null};
            r51 = r52.healthTitle;
            r50 = [];
            r50[0] = r51;
            r51 = {color: null};
            r53 = r38.danger;
            r51.color = r53;
            r50[1] = r51;
            r44.style = r50;
            r50 = r9[10];
            if (typeof r50 === "function") { block = 3932; continue; }
            r64 = "Trying to call a non-function";
            r50 = H.invalid(r64);
          case 3932:
            r50 = H.scope(null);
            r50[0] = r28;
            r51 = r9[9];
            r54 = r28.reason;
            if (typeof r51 === "function") { block = 3969; continue; }
            r64 = "Trying to call a non-function";
            r51 = H.invalid(r64);
          case 3969:
            r51 = r54;
            if (!r51) { block = 3983; continue; }
            r53 = r9[8];
            r51 = r53[r54];
          case 3983:
            if (r51) { block = 3990; continue; }
            r51 = "devices.network.unreachable";
          case 3990:
            r54 = r28.problems;
            r53 = r54.find;
            r50 = make29167(r50);
            r50 = Reflect.apply(r53, r54, [r50]);
            r7 = r50 == r6;
            r53 = void 0;
            if (r7) { block = 4025; continue; }
            r53 = r50.label;
          case 4025:
            if (r53) { block = 4037; continue; }
            r50 = "devices.channel.custom";
            r53 = Reflect.apply(r37, r5, [r50]);
          case 4037:
            r50 = {name: null};
            r50.name = r53;
            r50 = Reflect.apply(r37, r5, [r51, r50]);
            r44.children = r50;
            r46 = Reflect.apply(r47, r5, [r46, r44]);
            r44 = [];
            r44[0] = r46;
            r47 = r49.jsx;
            r46 = r45.TouchableOpacity;
            r45 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r51 = r52.healthBtn;
            r50 = [];
            r50[0] = r51;
            r51 = {borderColor: null};
            r53 = r38.border;
            r51.borderColor = r53;
            r50[1] = r51;
            r45.style = r50;
            r51 = "devices.network.askAi";
            r50 = Reflect.apply(r37, r5, [r51]);
            r45.accessibilityLabel = r50;
            r50 = make29163(r35);
            r45.onPress = r50;
            r50 = r49.jsx;
            r49 = r48.default;
            r48 = {style: null, children: null};
            r53 = r52.healthBtnText;
            r52 = [];
            r52[0] = r53;
            r53 = {color: null};
            r54 = r38.text;
            r53.color = r54;
            r52[1] = r53;
            r48.style = r52;
            r51 = Reflect.apply(r37, r5, [r51]);
            r48.children = r51;
            r48 = Reflect.apply(r50, r5, [r49, r48]);
            r45.children = r48;
            r45 = Reflect.apply(r47, r5, [r46, r45]);
            r44[1] = r45;
            r41.children = r44;
            r8 = Reflect.apply(r43, r5, [r42, r41]);
          case 4243:
            r41 = r38.border;
            r1 = 87;
            r10[r1] = r41;
            r41 = r38.danger;
            r1 = 88;
            r10[r1] = r41;
            r41 = r38.text;
            r1 = 89;
            r10[r1] = r41;
            r1 = 90;
            r10[r1] = r29;
            r1 = 91;
            r10[r1] = r26;
            r1 = 92;
            r10[r1] = r28;
            r1 = 93;
            r10[r1] = r23;
            r1 = 94;
            r10[r1] = r13;
            r1 = 95;
            r10[r1] = r37;
            r1 = 96;
            r10[r1] = r12;
            r1 = 97;
            r10[r1] = r8;
            r24 = r8;
          case 4339:
            r23 = r10[98];
            r8 = r38.border;
            if (!(r23 === r8)) { block = 4403; continue; }
            r23 = r10[99];
            r8 = r38.text;
            if (!(r23 === r8)) { block = 4403; continue; }
            r23 = r10[100];
            r8 = r38.textMuted;
            if (!(r23 === r8)) { block = 4403; continue; }
            r8 = r10[101];
            if (!(r8 === r22)) { block = 4403; continue; }
            r8 = r10[102];
            if (!(r8 === r37)) { block = 4403; continue; }
            r23 = r10[103];
            block = 4706; continue;
          case 4403:
            r8 = null;
            if (!r22) { block = 4646; continue; }
            r46 = r9[7];
            r43 = r46.jsxs;
            r41 = r9[3];
            r42 = r41.View;
            r41 = {style: null, children: null};
            r48 = r9[21];
            r45 = r48.restartNote;
            r44 = [];
            r44[0] = r45;
            r45 = {borderColor: null};
            r47 = r38.border;
            r45.borderColor = r47;
            r44[1] = r45;
            r41.style = r44;
            r49 = r46.jsx;
            r45 = r9[6];
            r47 = r45.default;
            r44 = {style: null, children: null};
            r51 = r48.restartTitle;
            r50 = [];
            r50[0] = r51;
            r51 = {color: null};
            r52 = r38.text;
            r51.color = r52;
            r50[1] = r51;
            r44.style = r50;
            r50 = "drawer.device.restartDshTitle";
            r50 = Reflect.apply(r37, r5, [r50]);
            r44.children = r50;
            r47 = Reflect.apply(r49, r5, [r47, r44]);
            r44 = [];
            r44[0] = r47;
            r47 = r46.jsx;
            r46 = r45.default;
            r45 = {style: null, children: null};
            r49 = r48.restartBody;
            r48 = [];
            r48[0] = r49;
            r49 = {color: null};
            r50 = r38.textMuted;
            r49.color = r50;
            r48[1] = r49;
            r45.style = r48;
            r48 = "drawer.device.restartDshBody";
            r48 = Reflect.apply(r37, r5, [r48]);
            r45.children = r48;
            r45 = Reflect.apply(r47, r5, [r46, r45]);
            r44[1] = r45;
            r41.children = r44;
            r8 = Reflect.apply(r43, r5, [r42, r41]);
          case 4646:
            r41 = r38.border;
            r1 = 98;
            r10[r1] = r41;
            r41 = r38.text;
            r1 = 99;
            r10[r1] = r41;
            r41 = r38.textMuted;
            r1 = 100;
            r10[r1] = r41;
            r1 = 101;
            r10[r1] = r22;
            r1 = 102;
            r10[r1] = r37;
            r1 = 103;
            r10[r1] = r8;
            r23 = r8;
          case 4706:
            r22 = r10[104];
            r8 = r38.border;
            if (!(r22 === r8)) { block = 4770; continue; }
            r22 = r10[105];
            r8 = r38.text;
            if (!(r22 === r8)) { block = 4770; continue; }
            r22 = r10[106];
            r8 = r38.textMuted;
            if (!(r22 === r8)) { block = 4770; continue; }
            r8 = r10[107];
            if (!(r8 === r21)) { block = 4770; continue; }
            r8 = r10[108];
            if (!(r8 === r37)) { block = 4770; continue; }
            r22 = r10[109];
            block = 5073; continue;
          case 4770:
            r8 = null;
            if (!r21) { block = 5013; continue; }
            r46 = r9[7];
            r43 = r46.jsxs;
            r41 = r9[3];
            r42 = r41.View;
            r41 = {style: null, children: null};
            r48 = r9[21];
            r45 = r48.restartNote;
            r44 = [];
            r44[0] = r45;
            r45 = {borderColor: null};
            r47 = r38.border;
            r45.borderColor = r47;
            r44[1] = r45;
            r41.style = r44;
            r49 = r46.jsx;
            r45 = r9[6];
            r47 = r45.default;
            r44 = {style: null, children: null};
            r51 = r48.restartTitle;
            r50 = [];
            r50[0] = r51;
            r51 = {color: null};
            r52 = r38.text;
            r51.color = r52;
            r50[1] = r51;
            r44.style = r50;
            r50 = "drawer.device.restartDshTitle";
            r50 = Reflect.apply(r37, r5, [r50]);
            r44.children = r50;
            r47 = Reflect.apply(r49, r5, [r47, r44]);
            r44 = [];
            r44[0] = r47;
            r47 = r46.jsx;
            r46 = r45.default;
            r45 = {style: null, children: null};
            r49 = r48.restartBody;
            r48 = [];
            r48[0] = r49;
            r49 = {color: null};
            r50 = r38.textMuted;
            r49.color = r50;
            r48[1] = r49;
            r45.style = r48;
            r48 = "err.host.injectMissing";
            r48 = Reflect.apply(r37, r5, [r48]);
            r45.children = r48;
            r45 = Reflect.apply(r47, r5, [r46, r45]);
            r44[1] = r45;
            r41.children = r44;
            r8 = Reflect.apply(r43, r5, [r42, r41]);
          case 5013:
            r41 = r38.border;
            r1 = 104;
            r10[r1] = r41;
            r41 = r38.text;
            r1 = 105;
            r10[r1] = r41;
            r41 = r38.textMuted;
            r1 = 106;
            r10[r1] = r41;
            r1 = 107;
            r10[r1] = r21;
            r1 = 108;
            r10[r1] = r37;
            r1 = 109;
            r10[r1] = r8;
            r22 = r8;
          case 5073:
            r8 = r10[110];
            if (!(r8 === r40)) { block = 5289; continue; }
            r8 = r10[111];
            if (!(r8 === r39)) { block = 5289; continue; }
            r21 = r10[112];
            r8 = r38.border;
            if (!(r21 === r8)) { block = 5289; continue; }
            r21 = r10[113];
            r8 = r38.danger;
            if (!(r21 === r8)) { block = 5289; continue; }
            r21 = r10[114];
            r8 = r38.text;
            if (!(r21 === r8)) { block = 5289; continue; }
            r21 = r10[115];
            r8 = r38.textMuted;
            if (!(r21 === r8)) { block = 5289; continue; }
            r21 = r10[116];
            r8 = r38.textSecondary;
            if (!(r21 === r8)) { block = 5289; continue; }
            r8 = r10[117];
            if (!(r8 === r37)) { block = 5289; continue; }
            r8 = r10[118];
            if (!(r8 === r34)) { block = 5289; continue; }
            r8 = r10[119];
            if (!(r8 === r12)) { block = 5289; continue; }
            r21 = r10[120];
            r8 = r14.ledger;
            if (!(r21 === r8)) { block = 5289; continue; }
            r21 = r10[121];
            r8 = r14.outages;
            if (!(r21 === r8)) { block = 5289; continue; }
            r21 = r10[122];
            r8 = r14.path;
            if (!(r21 === r8)) { block = 5289; continue; }
            r21 = r10[123];
            r8 = r14.samples;
            if (!(r21 === r8)) { block = 5289; continue; }
            r21 = r10[124];
            r8 = r14.stats;
            if (!(r21 === r8)) { block = 5289; continue; }
            r21 = r10[125];
            r8 = r14.ticks;
            if (!(r21 === r8)) { block = 5289; continue; }
            r21 = r10[126];
            block = 7066; continue;
          case 5289:
            r8 = null;
            if (!r12) { block = 6886; continue; }
            r41 = r14.samples;
            r41 = r41.length;
            if (r41 === r4) { block = 6799; continue; }
            r49 = r9[7];
            r43 = r49.jsxs;
            r42 = r49.Fragment;
            r46 = r49.jsx;
            r41 = r9[3];
            r45 = r41.View;
            r44 = {style: null, children: null};
            r51 = r9[21];
            r48 = r51.chart;
            r47 = [];
            r47[0] = r48;
            r48 = {height: null, borderColor: null};
            r7 = r9[14];
            r48.height = r7;
            r50 = r38.border;
            r48.borderColor = r50;
            r47[1] = r48;
            r44.style = r47;
            r50 = r49.jsxs;
            r54 = r9[5];
            r48 = r54.default;
            r47 = {width: null, height: null, children: null};
            r47.width = r39;
            r47.height = r7;
            r55 = r14.ticks;
            r53 = r55.map;
            r52 = make29164(r35);
            r53 = Reflect.apply(r53, r55, [r52]);
            r52 = [];
            r52[0] = r53;
            r55 = r14.path;
            r53 = null;
            if (!r55) { block = 5508; continue; }
            r56 = r49.jsx;
            r55 = r54.Path;
            r54 = {d: null, stroke: null, strokeWidth: 1.5, fill: "none"};
            r57 = r14.path;
            r54.d = r57;
            r54.stroke = r34;
            r53 = Reflect.apply(r56, r5, [r55, r54]);
          case 5508:
            r52[1] = r53;
            r47.children = r52;
            r47 = Reflect.apply(r50, r5, [r48, r47]);
            r44.children = r47;
            r45 = Reflect.apply(r46, r5, [r45, r44]);
            r44 = [];
            r44[0] = r45;
            r47 = r49.jsxs;
            r46 = r41.View;
            r45 = {style: null, children: null};
            r48 = r51.axisRow;
            r45.style = r48;
            r53 = r49.jsx;
            r48 = r9[6];
            r52 = r48.default;
            r50 = {style: null, children: null};
            r55 = r51.axis;
            r54 = [];
            r54[0] = r55;
            r55 = {color: null};
            r56 = r38.textMuted;
            r55.color = r56;
            r54[1] = r55;
            r50.style = r54;
            r55 = {minutes: null};
            r54 = r9[19];
            r55.minutes = r54;
            r54 = "drawer.device.net.ago";
            r54 = Reflect.apply(r37, r5, [r54, r55]);
            r50.children = r54;
            r52 = Reflect.apply(r53, r5, [r52, r50]);
            r50 = [];
            r50[0] = r52;
            r54 = r49.jsx;
            r53 = r48.default;
            r52 = {style: null, children: null};
            r56 = r51.axis;
            r55 = [];
            r55[0] = r56;
            r56 = {color: null};
            r57 = r38.textMuted;
            r56.color = r57;
            r55[1] = r56;
            r52.style = r55;
            r55 = "drawer.device.net.now";
            r55 = Reflect.apply(r37, r5, [r55]);
            r52.children = r55;
            r52 = Reflect.apply(r54, r5, [r53, r52]);
            r50[1] = r52;
            r45.children = r50;
            r45 = Reflect.apply(r47, r5, [r46, r45]);
            r44[1] = r45;
            r47 = r49.jsxs;
            r46 = r41.View;
            r45 = {style: null, children: null};
            r50 = r51.statRow;
            r45.style = r50;
            r53 = r49.jsxs;
            r52 = r41.View;
            r50 = {style: null, children: null};
            r54 = r51.statCell;
            r50.style = r54;
            r56 = r49.jsx;
            r55 = r48.default;
            r54 = {style: null, numberOfLines: 1, children: null};
            r58 = r51.statLabel;
            r57 = [];
            r57[0] = r58;
            r58 = {color: null};
            r59 = r38.textSecondary;
            r58.color = r59;
            r57[1] = r58;
            r54.style = r57;
            r57 = "drawer.device.net.fastest";
            r57 = Reflect.apply(r37, r5, [r57]);
            r54.children = r57;
            r55 = Reflect.apply(r56, r5, [r55, r54]);
            r54 = [];
            r54[0] = r55;
            r57 = r49.jsx;
            r56 = r48.default;
            r55 = {style: null, numberOfLines: 1, children: null};
            r59 = r51.statValue;
            r58 = [];
            r58[0] = r59;
            r59 = {color: null};
            r60 = r38.text;
            r59.color = r60;
            r58[1] = r59;
            r55.style = r58;
            r58 = r32[21];
            r58 = Reflect.apply(r33, r5, [r58]);
            r59 = r58.formatLatencyMs;
            r58 = r14.stats;
            r58 = r58.fastest;
            r58 = Reflect.apply(r59, r5, [r58]);
            if (!(r58 == r6)) { block = 5988; continue; }
            r58 = "—";
          case 5988:
            r55.children = r58;
            r55 = Reflect.apply(r57, r5, [r56, r55]);
            r54[1] = r55;
            r50.children = r54;
            r52 = Reflect.apply(r53, r5, [r52, r50]);
            r50 = [];
            r50[0] = r52;
            r54 = r49.jsxs;
            r53 = r41.View;
            r52 = {style: null, children: null};
            r55 = r51.statCell;
            r52.style = r55;
            r57 = r49.jsx;
            r56 = r48.default;
            r55 = {style: null, numberOfLines: 1, children: null};
            r59 = r51.statLabel;
            r58 = [];
            r58[0] = r59;
            r59 = {color: null};
            r60 = r38.textSecondary;
            r59.color = r60;
            r58[1] = r59;
            r55.style = r58;
            r58 = "drawer.device.net.average";
            r58 = Reflect.apply(r37, r5, [r58]);
            r55.children = r58;
            r56 = Reflect.apply(r57, r5, [r56, r55]);
            r55 = [];
            r55[0] = r56;
            r58 = r49.jsx;
            r57 = r48.default;
            r56 = {style: null, numberOfLines: 1, children: null};
            r60 = r51.statValue;
            r59 = [];
            r59[0] = r60;
            r60 = {color: null};
            r61 = r38.text;
            r60.color = r61;
            r59[1] = r60;
            r56.style = r59;
            r59 = r32[21];
            r59 = Reflect.apply(r33, r5, [r59]);
            r60 = r59.formatLatencyMs;
            r59 = r14.stats;
            r59 = r59.average;
            r59 = Reflect.apply(r60, r5, [r59]);
            if (!(r59 == r6)) { block = 6227; continue; }
            r59 = "—";
          case 6227:
            r56.children = r59;
            r56 = Reflect.apply(r58, r5, [r57, r56]);
            r55[1] = r56;
            r52.children = r55;
            r52 = Reflect.apply(r54, r5, [r53, r52]);
            r50[1] = r52;
            r54 = r49.jsxs;
            r53 = r41.View;
            r52 = {style: null, children: null};
            r55 = r51.statCell;
            r52.style = r55;
            r57 = r49.jsx;
            r56 = r48.default;
            r55 = {style: null, numberOfLines: 1, children: null};
            r59 = r51.statLabel;
            r58 = [];
            r58[0] = r59;
            r59 = {color: null};
            r60 = r38.textSecondary;
            r59.color = r60;
            r58[1] = r59;
            r55.style = r58;
            r58 = "drawer.device.net.slowest";
            r58 = Reflect.apply(r37, r5, [r58]);
            r55.children = r58;
            r56 = Reflect.apply(r57, r5, [r56, r55]);
            r55 = [];
            r55[0] = r56;
            r58 = r49.jsx;
            r57 = r48.default;
            r56 = {style: null, numberOfLines: 1, children: null};
            r60 = r51.statValue;
            r59 = [];
            r59[0] = r60;
            r60 = {color: null};
            r61 = r38.text;
            r60.color = r61;
            r59[1] = r60;
            r56.style = r59;
            r59 = r32[21];
            r59 = Reflect.apply(r33, r5, [r59]);
            r60 = r59.formatLatencyMs;
            r59 = r14.stats;
            r59 = r59.slowest;
            r59 = Reflect.apply(r60, r5, [r59]);
            if (!(r59 == r6)) { block = 6462; continue; }
            r59 = "—";
          case 6462:
            r56.children = r59;
            r56 = Reflect.apply(r58, r5, [r57, r56]);
            r55[1] = r56;
            r52.children = r55;
            r52 = Reflect.apply(r54, r5, [r53, r52]);
            r50[2] = r52;
            r45.children = r50;
            r45 = Reflect.apply(r47, r5, [r46, r45]);
            r44[2] = r45;
            r45 = r14.outages;
            r7 = r45 > r4;
            r45 = null;
            if (!r7) { block = 6609; continue; }
            r50 = r49.jsx;
            r47 = r48.default;
            r46 = {style: null, children: null};
            r53 = r51.footer;
            r52 = [];
            r52[0] = r53;
            r53 = {color: null};
            r54 = r38.danger;
            r53.color = r54;
            r52[1] = r53;
            r46.style = r52;
            r53 = {count: null};
            r52 = r14.outages;
            r53.count = r52;
            r52 = "drawer.device.net.outages";
            r52 = Reflect.apply(r37, r5, [r52, r53]);
            r46.children = r52;
            r45 = Reflect.apply(r50, r5, [r47, r46]);
          case 6609:
            r44[3] = r45;
            r45 = r14.ledger;
            r45 = r45.length;
            r7 = r45 > r4;
            r45 = null;
            if (!r7) { block = 6777; continue; }
            r47 = r49.jsxs;
            r46 = r41.View;
            r41 = {style: null, children: null};
            r50 = r51.ledger;
            r41.style = r50;
            r50 = r49.jsx;
            r49 = r48.default;
            r48 = {style: null, children: null};
            r52 = r51.ledgerTitle;
            r51 = [];
            r51[0] = r52;
            r52 = {color: null};
            r53 = r38.textSecondary;
            r52.color = r53;
            r51[1] = r52;
            r48.style = r51;
            r51 = "drawer.device.net.connections";
            r51 = Reflect.apply(r37, r5, [r51]);
            r48.children = r51;
            r49 = Reflect.apply(r50, r5, [r49, r48]);
            r48 = [];
            r48[0] = r49;
            r51 = r14.ledger;
            r50 = r51.map;
            r49 = make29165(r35);
            r49 = Reflect.apply(r50, r51, [r49]);
            r48[1] = r49;
            r41.children = r48;
            r45 = Reflect.apply(r47, r5, [r46, r41]);
          case 6777:
            r41 = {children: null};
            r44[4] = r45;
            r41.children = r44;
            r41 = Reflect.apply(r43, r5, [r42, r41]);
            block = 6883; continue;
          case 6799:
            r42 = r9[7];
            r44 = r42.jsx;
            r42 = r9[6];
            r43 = r42.default;
            r42 = {style: null, children: null};
            r45 = r9[21];
            r46 = r45.measuring;
            r45 = [];
            r45[0] = r46;
            r46 = {color: null};
            r47 = r38.textSecondary;
            r46.color = r47;
            r45[1] = r46;
            r42.style = r45;
            r45 = "drawer.device.net.measuring";
            r45 = Reflect.apply(r37, r5, [r45]);
            r42.children = r45;
            r41 = Reflect.apply(r44, r5, [r43, r42]);
          case 6883:
            r8 = r41;
          case 6886:
            r4 = 110;
            r10[r4] = r40;
            r4 = 111;
            r10[r4] = r39;
            r39 = r38.border;
            r4 = 112;
            r10[r4] = r39;
            r39 = r38.danger;
            r4 = 113;
            r10[r4] = r39;
            r39 = r38.text;
            r4 = 114;
            r10[r4] = r39;
            r39 = r38.textMuted;
            r4 = 115;
            r10[r4] = r39;
            r38 = r38.textSecondary;
            r4 = 116;
            r10[r4] = r38;
            r4 = 117;
            r10[r4] = r37;
            r4 = 118;
            r10[r4] = r34;
            r4 = 119;
            r10[r4] = r12;
            r12 = r14.ledger;
            r10[r0] = r12;
            r12 = r14.outages;
            r0 = 121;
            r10[r0] = r12;
            r12 = r14.path;
            r0 = 122;
            r10[r0] = r12;
            r12 = r14.samples;
            r0 = 123;
            r10[r0] = r12;
            r12 = r14.stats;
            r0 = 124;
            r10[r0] = r12;
            r12 = r14.ticks;
            r0 = 125;
            r10[r0] = r12;
            r0 = 126;
            r10[r0] = r8;
            r21 = r8;
          case 7066:
            r8 = r10[127];
            if (!(r8 === r31)) { block = 7168; continue; }
            r8 = r10[128];
            if (!(r8 === r30)) { block = 7168; continue; }
            r8 = r10[129];
            if (!(r8 === r29)) { block = 7168; continue; }
            r8 = r10[130];
            if (!(r8 === r26)) { block = 7168; continue; }
            r12 = r10[131];
            r7 = r28 == r6;
            r8 = void 0;
            if (r7) { block = 7117; continue; }
            r8 = r28.show;
          case 7117:
            if (!(r12 === r8)) { block = 7168; continue; }
            r8 = r10[132];
            if (!(r8 === r13)) { block = 7168; continue; }
            r8 = r10[133];
            if (!(r8 === r25)) { block = 7168; continue; }
            r12 = r10[134];
            r8 = r14.stats;
            if (!(r12 === r8)) { block = 7168; continue; }
            r8 = r10[135];
            if (!(r8 === r11)) { block = 7168; continue; }
            r12 = r10[136];
            block = 7379; continue;
          case 7168:
            r8 = null;
            if (!r31) { block = 7285; continue; }
            r34 = r9[7];
            r34 = r34.jsx;
            r32 = r32[29];
            r32 = Reflect.apply(r33, r5, [r32]);
            r33 = r32.DeviceNetworkDiagnostics;
            r32 = {visible: null, deviceId: null, deviceName: null, channelLabel: null, api: null, stats: null, onOpenReport: null, autoOpen: null};
            r32.visible = r11;
            r32.deviceId = r29;
            r32.deviceName = r26;
            r32.channelLabel = r30;
            r32.api = r31;
            r37 = r14.stats;
            r32.stats = r37;
            r35 = make29166(r35);
            r32.onOpenReport = r35;
            r35 = !r25;
            if (!r25) { block = 7274; continue; }
            r37 = H.globalValue("Boolean");
            r7 = r28 == r6;
            r36 = void 0;
            if (r7) { block = 7269; continue; }
            r36 = r28.show;
          case 7269:
            r35 = Reflect.apply(r37, r5, [r36]);
          case 7274:
            r32.autoOpen = r35;
            r8 = Reflect.apply(r34, r5, [r33, r32, r29]);
          case 7285:
            r0 = 127;
            r10[r0] = r31;
            r0 = 128;
            r10[r0] = r30;
            r0 = 129;
            r10[r0] = r29;
            r0 = 130;
            r10[r0] = r26;
            r6 = r28 == r6;
            r26 = void 0;
            if (r6) { block = 7328; continue; }
            r26 = r28.show;
          case 7328:
            r0 = 131;
            r10[r0] = r26;
            r0 = 132;
            r10[r0] = r13;
            r0 = 133;
            r10[r0] = r25;
            r14 = r14.stats;
            r0 = 134;
            r10[r0] = r14;
            r0 = 135;
            r10[r0] = r11;
            r0 = 136;
            r10[r0] = r8;
            r12 = r8;
          case 7379:
            r8 = r10[137];
            if (!(r8 === r24)) { block = 7428; continue; }
            r8 = r10[138];
            if (!(r8 === r23)) { block = 7428; continue; }
            r8 = r10[139];
            if (!(r8 === r22)) { block = 7428; continue; }
            r8 = r10[140];
            if (!(r8 === r21)) { block = 7428; continue; }
            r8 = r10[141];
            if (!(r8 === r12)) { block = 7428; continue; }
            r14 = r10[142];
            block = 7553; continue;
          case 7428:
            r8 = r9[7];
            r26 = r8.jsxs;
            r8 = r9[3];
            r25 = r8.View;
            r8 = {collapsable: false, style: null, onLayout: null, children: null};
            r28 = r9[21];
            r28 = r28.scrollContent;
            r8.style = r28;
            r8.onLayout = r27;
            r27 = [];
            r27[0] = r24;
            r27[1] = r23;
            r27[2] = r22;
            r27[3] = r21;
            r27[4] = r12;
            r8.children = r27;
            r8 = Reflect.apply(r26, r5, [r25, r8]);
            r0 = 137;
            r10[r0] = r24;
            r0 = 138;
            r10[r0] = r23;
            r0 = 139;
            r10[r0] = r22;
            r0 = 140;
            r10[r0] = r21;
            r0 = 141;
            r10[r0] = r12;
            r0 = 142;
            r10[r0] = r8;
            r14 = r8;
          case 7553:
            r8 = r10[143];
            if (!(r8 === r20)) { block = 7575; continue; }
            r8 = r10[144];
            if (!(r8 === r14)) { block = 7575; continue; }
            r12 = r10[145];
            block = 7656; continue;
          case 7575:
            r8 = r9[7];
            r22 = r8.jsx;
            r8 = r9[3];
            r21 = r8.ScrollView;
            r8 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, bounces: false, overScrollMode: "never", children: null};
            r8.style = r20;
            r23 = r9[21];
            r23 = r23.scrollContent;
            r8.contentContainerStyle = r23;
            r8.children = r14;
            r8 = Reflect.apply(r22, r5, [r21, r8]);
            r0 = 143;
            r10[r0] = r20;
            r0 = 144;
            r10[r0] = r14;
            r0 = 145;
            r10[r0] = r8;
            r12 = r8;
          case 7656:
            r8 = r10[146];
            if (!(r8 === r19)) { block = 7694; continue; }
            r8 = r10[147];
            if (!(r8 === r18)) { block = 7694; continue; }
            r8 = r10[148];
            if (!(r8 === r17)) { block = 7694; continue; }
            r8 = r10[149];
            if (!(r8 === r12)) { block = 7694; continue; }
            r14 = r10[150];
            block = 7795; continue;
          case 7694:
            r8 = r9[7];
            r21 = r8.jsxs;
            r8 = r9[4];
            r8 = r8.default;
            r20 = r8.View;
            r8 = {style: null, pointerEvents: null, accessibilityViewIsModal: true, importantForAccessibility: "yes", children: null};
            r8.style = r19;
            r8.pointerEvents = r18;
            r22 = [];
            r22[0] = r17;
            r22[1] = r12;
            r8.children = r22;
            r8 = Reflect.apply(r21, r5, [r20, r8]);
            r0 = 146;
            r10[r0] = r19;
            r0 = 147;
            r10[r0] = r18;
            r0 = 148;
            r10[r0] = r17;
            r0 = 149;
            r10[r0] = r12;
            r0 = 150;
            r10[r0] = r8;
            r14 = r8;
          case 7795:
            r8 = r10[151];
            if (!(r8 === r16)) { block = 7825; continue; }
            r8 = r10[152];
            if (!(r8 === r15)) { block = 7825; continue; }
            r8 = r10[153];
            if (!(r8 === r14)) { block = 7825; continue; }
            r12 = r10[154];
            block = 7906; continue;
          case 7825:
            r8 = r9[7];
            r18 = r8.jsxs;
            r8 = r9[3];
            r17 = r8.View;
            r8 = {style: null, children: null};
            r8.style = r16;
            r19 = [];
            r19[0] = r15;
            r19[1] = r14;
            r8.children = r19;
            r8 = Reflect.apply(r18, r5, [r17, r8]);
            r0 = 151;
            r10[r0] = r16;
            r0 = 152;
            r10[r0] = r15;
            r0 = 153;
            r10[r0] = r14;
            r0 = 154;
            r10[r0] = r8;
            r12 = r8;
          case 7906:
            r8 = r10[155];
            if (!(r8 === r13)) { block = 7936; continue; }
            r8 = r10[156];
            if (!(r8 === r12)) { block = 7936; continue; }
            r8 = r10[157];
            if (!(r8 === r11)) { block = 7936; continue; }
            r8 = r10[158];
            block = 8014; continue;
          case 7936:
            r14 = r9[7];
            r15 = r14.jsx;
            r9 = r9[3];
            r14 = r9.Modal;
            r9 = {transparent: true, visible: null, animationType: "none", onRequestClose: null, children: null};
            r9.visible = r11;
            r9.onRequestClose = r13;
            r9.children = r12;
            r9 = Reflect.apply(r15, r5, [r14, r9]);
            r0 = 155;
            r10[r0] = r13;
            r0 = 156;
            r10[r0] = r12;
            r0 = 157;
            r10[r0] = r11;
            r0 = 158;
            r10[r0] = r9;
            r8 = r9;
          case 8014:
            return r8;
        }
      }
    }, env);
  }

  // F18375 · _temp
  function make18375(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[18];
      const value4 = value(value3);
      const get_watchLatency = value4.watchLatency;
      return get_watchLatency(null);
    }, env);
  }

  // F18376 · healthReasonKey
  function make18376(env) {
    return H.capture(function healthReasonKey(arg1) {
    }, env);
  }

  // F18377 · verdictReasonText
  function make18377(env) {
    return H.capture(function verdictReasonText(arg1, arg2) {
    }, env);
  }

  // F18378 · routeLabelText
  function make18378(env) {
    return H.capture(function routeLabelText(arg1, arg2) {
    }, env);
  }

  // F18379 · routeStateText
  function make18379(env) {
    return H.capture(function routeStateText(arg1, arg2) {
    }, env);
  }

  // F29155
  function make29155(env) {
    return H.capture(function fn29155(arg1) {
      const get_state = arg1.state;
      return get_state === "unreachable";
    }, env);
  }

  // F29156
  function make29156(env) {
    return H.capture(function fn29156(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env.p;
      r4 = r1[12];
      r2 = env;
      r2 = r2[0];
      r3 = arg1;
      r3 = r3.route;
      if (!(typeof r4 === "function")) {
        r5 = "Trying to call a non-function";
        r4 = H.invalid(r5);
      }
      r1 = r1[11];
      r1 = r1[r3];
      if (!(r1)) {
        r1 = r3;
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F29157
  function make29157(env) {
    return H.capture(function fn29157(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r1 = arg1;
      r2 = env.p;
      r4 = r2[12];
      r3 = env;
      r3 = r3[0];
      r5 = r1.route;
      if (!(typeof r4 === "function")) {
        r14 = "Trying to call a non-function";
        r4 = H.invalid(r14);
      }
      r4 = r2[11];
      r4 = r4[r5];
      if (!(r4)) {
        r4 = r5;
      }
      r0 = void 0;
      r7 = Reflect.apply(r3, r0, [r4]);
      r2 = r2[13];
      r4 = r1.state;
      if (!(typeof r2 === "function")) {
        r14 = "Trying to call a non-function";
        r2 = H.invalid(r14);
      }
      r2 = "reachable";
      if (!(r4 === r2)) {
        r2 = "unreachable";
        if (!(r4 === r2)) {
          r2 = "missing";
          if (!(r4 === r2)) {
            r2 = "devices.network.unverified";
            r6 = Reflect.apply(r3, r0, [r2]);
          } else {
            r2 = "devices.network.missing";
            r6 = Reflect.apply(r3, r0, [r2]);
          }
        } else {
          r2 = "devices.network.unreachable";
          r6 = Reflect.apply(r3, r0, [r2]);
        }
      } else {
        r2 = "devices.network.reachable";
        r6 = Reflect.apply(r3, r0, [r2]);
      }
      r2 = r1.latencyMs;
      r5 = "";
      r4 = r5;
      if (!(!(typeof r2 === "number"))) {
        r9 = r1.latencyMs;
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r8 = r2.concat;
        r3 = "ms";
        r2 = " ";
        r4 = Reflect.apply(r8, r2, [r9, r3]);
      }
      r2 = r1.note;
      if (r2) {
        r3 = r1.note;
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r2 = r1.concat;
        r1 = " - ";
        r5 = Reflect.apply(r2, r1, [r3]);
      }
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r13 = ": ";
      r15 = "  ";
      r14 = r7;
      r12 = r6;
      r11 = r4;
      r10 = r5;
      r1 = Reflect.apply(r3, r15, [r14, r13, r12, r11, r10]);
      return r1;
    }, env);
  }

  // F29158 · t1
  function make29158(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r5 = r3[0];
      r2 = env.p;
      r6 = r2[0];
      r4 = r2[1];
      r4 = r4[18];
      r0 = void 0;
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = r4.watchLatency;
      if (!(r5)) {
        r1 = null;
        r5 = Reflect.apply(r4, r0, [r1]);
        return r0;
      }
      r3 = r3[1];
      r3 = Reflect.apply(r4, r0, [r3]);
      r2 = r2[20];
      return r2;
    }, env);
  }

  // F29159
  function make29159(env) {
    return H.capture(function fn29159(arg1) {
      const get_channel = arg1.channel;
      const value = env[12];
      return get_channel === value;
    }, env);
  }

  // F29160 · t14
  function make29160(env) {
    return H.capture(function t14(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r6 = arg1;
            r1 = "relay";
            if (r6 === r1) { block = 265; continue; }
            r1 = "IPv6";
            r3 = "ipv6";
            if (r6 === r3) { block = 263; continue; }
            r4 = "lan";
            if (r6 === r4) { block = 182; continue; }
            r3 = "tunnel";
            if (r6 === r3) { block = 165; continue; }
            r3 = "p2p";
            if (r6 === r3) { block = 148; continue; }
            r3 = "tcp";
            if (r6 === r3) { block = 131; continue; }
            r3 = "cloudflare";
            if (r6 === r3) { block = 114; continue; }
            r3 = "";
            r5 = "custom";
            if (!(r6 === r5)) { block = 112; continue; }
            r5 = r2[3];
            if (r5) { block = 109; continue; }
            r7 = r2[6];
            r6 = "devices.channel.custom";
            r0 = void 0;
            r5 = Reflect.apply(r7, r0, [r6]);
          case 109:
            r3 = r5;
          case 112:
            block = 129; continue;
          case 114:
            r6 = r2[6];
            r5 = "drawer.device.channel.cloudflare";
            r0 = void 0;
            r3 = Reflect.apply(r6, r0, [r5]);
          case 129:
            block = 146; continue;
          case 131:
            r6 = r2[6];
            r5 = "devices.channel.tcp";
            r0 = void 0;
            r3 = Reflect.apply(r6, r0, [r5]);
          case 146:
            block = 163; continue;
          case 148:
            r6 = r2[6];
            r5 = "devices.channel.p2p";
            r0 = void 0;
            r3 = Reflect.apply(r6, r0, [r5]);
          case 163:
            block = 180; continue;
          case 165:
            r6 = r2[6];
            r5 = "devices.channel.tunnel";
            r0 = void 0;
            r3 = Reflect.apply(r6, r0, [r5]);
          case 180:
            block = 260; continue;
          case 182:
            r7 = arg2;
            if (!r7) { block = 192; continue; }
            if (!(r7 === r4)) { block = 216; continue; }
          case 192:
            r4 = r2[3];
            if (r4) { block = 214; continue; }
            r6 = r2[6];
            r5 = "drawer.device.channel.lan";
            r0 = void 0;
            r4 = Reflect.apply(r6, r0, [r5]);
          case 214:
            block = 257; continue;
          case 216:
            r6 = r2[6];
            r5 = env.p;
            r8 = r5[0];
            r5 = r5[1];
            r5 = r5[22];
            r0 = void 0;
            r5 = Reflect.apply(r8, r0, [r5]);
            r5 = r5.DIRECT_CHANNEL_KEYS;
            r5 = r5[r7];
            r4 = Reflect.apply(r6, r0, [r5]);
          case 257:
            r3 = r4;
          case 260:
            r1 = r3;
          case 263:
            block = 280; continue;
          case 265:
            r3 = r2[6];
            r2 = "drawer.device.channel.relay";
            r0 = void 0;
            r1 = Reflect.apply(r3, r0, [r2]);
          case 280:
            return r1;
        }
      }
    }, env);
  }

  // F29161 · t28
  function make29161(env) {
    return H.capture(function t28(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = arg1;
      r3 = r3.nativeEvent;
      r3 = r3.layout;
      r3 = r3.height;
      r4 = globalThis;
      r6 = H.globalValue("Math");
      r5 = r6.abs;
      r4 = r2[9];
      r4 = r3 - r4;
      r4 = Reflect.apply(r5, r6, [r4]);
      r0 = 0.5;
      if (!(!(r4 > r0))) {
        r2 = r2[10];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29162 · t37
  function make29162(env) {
    return H.capture(function t37(arg1) {
      const scope = H.scope(null);
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_height = get_layout.height;
      scope[0] = get_height;
      const value = env[11];
      const value2 = make35145(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F29163 · onPress
  function make29163(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      r7 = env;
      r19 = env.p;
      r12 = r19[10];
      r17 = r7[8];
      r14 = r7[6];
      if (!(typeof r12 === "function")) {
        r32 = "Trying to call a non-function";
        r5 = H.invalid(r32);
      }
      r5 = H.scope(null);
      r5[0] = r17;
      r16 = r19[9];
      r9 = r17.reason;
      if (!(typeof r16 === "function")) {
        r32 = "Trying to call a non-function";
        r6 = H.invalid(r32);
      }
      r6 = r9;
      if (r6) {
        r8 = r19[8];
        r6 = r8[r9];
      }
      if (!(r6)) {
        r6 = "devices.network.unreachable";
      }
      r9 = r17.problems;
      r8 = r9.find;
      r5 = make29167(r5);
      r5 = Reflect.apply(r8, r9, [r5]);
      r2 = null;
      r3 = r5 == r2;
      r1 = void 0;
      r8 = void 0;
      if (!(r3)) {
        r8 = r5.label;
      }
      if (!(r8)) {
        r5 = "devices.channel.custom";
        r8 = Reflect.apply(r14, r1, [r5]);
      }
      r5 = {name: null};
      r5.name = r8;
      r8 = Reflect.apply(r14, r1, [r6, r5]);
      r6 = r19[0];
      r5 = r19[1];
      r9 = r5[15];
      r9 = Reflect.apply(r6, r1, [r9]);
      r9 = r9.readNetworkHealthFact;
      r10 = r7[1];
      r13 = Reflect.apply(r9, r1, [r10]);
      r24 = "-";
      r11 = r24;
      if (r13) {
        r9 = r13.routes;
        r9 = r9.length;
        r0 = 0;
        r3 = r9 > r0;
        r11 = r24;
        if (r3) {
          r18 = r13.routes;
          r15 = r18.map;
          r9 = make35146(r7);
          r18 = Reflect.apply(r15, r18, [r9]);
          r15 = r18.join;
          r9 = " ";
          r11 = Reflect.apply(r15, r18, [r9]);
        }
      }
      r9 = {name: null, channel: null, network: null, device: null, routes: null, hint: null};
      r15 = r7[2];
      r9.name = r15;
      r15 = r7[14];
      if (!(r15)) {
        r15 = r24;
      }
      r9.channel = r15;
      r15 = r5[25];
      r15 = Reflect.apply(r6, r1, [r15]);
      r15 = r15.currentNetworkType;
      r15 = Reflect.apply(r15, r1, []);
      if (!(r15)) {
        r15 = r24;
      }
      r9.network = r15;
      r18 = r7[7];
      r15 = r24;
      if (r18) {
        r18 = "devices.network.reachable";
        r15 = Reflect.apply(r14, r1, [r18]);
      }
      r9.device = r15;
      r9.routes = r11;
      r9.hint = r8;
      r8 = "devices.network.askAiPrompt";
      r8 = Reflect.apply(r14, r1, [r8, r9]);
      r9 = "devices.network.askAiSkill";
      r9 = Reflect.apply(r14, r1, [r9]);
      r11 = [];
      r11[0] = r9;
      r11[1] = r8;
      r9 = H.scope(r19);
      r9[0] = r14;
      r18 = "";
      r8 = r18;
      if (r13) {
        r25 = r13.host;
        r21 = r13.routes;
        r20 = r21.filter;
        r15 = make29155(r1);
        r21 = Reflect.apply(r20, r21, [r15]);
        r20 = r21.map;
        r15 = make29156(r9);
        r20 = Reflect.apply(r20, r21, [r15]);
        r3 = r25 == r2;
        r21 = void 0;
        if (!(r3)) {
          r21 = r25.plugin;
        }
        if (!(r21)) {
          r21 = r24;
        }
        r15 = {plugin: null, host: null, sidecar: null, lanPort: null, relay: null, tunnel: null, mirror: null, faults: null, channel: null, network: null, sameLan: null, ip: null, device: null, credential: null, service: null, portListening: null, verdict: null};
        r15.plugin = r21;
        r21 = r24;
        if (r25) {
          r22 = r25.platform;
          r26 = [];
          r26[0] = r22;
          r22 = r25.arch;
          r26[1] = r22;
          r22 = r25.osVersion;
          r26[2] = r22;
          r23 = r26.filter;
          r22 = globalThis;
          r22 = H.globalValue("Boolean");
          r26 = Reflect.apply(r23, r26, [r22]);
          r23 = r26.join;
          r22 = " ";
          r22 = Reflect.apply(r23, r26, [r22]);
          if (!(r22)) {
            r22 = r24;
          }
          r21 = r22;
        }
        r15.host = r21;
        r3 = r25 == r2;
        r22 = void 0;
        if (!(r3)) {
          r22 = r25.sidecarState;
        }
        r21 = r24;
        if (r22) {
          r26 = r25.sidecarState;
          r22 = r25.sidecarRestarts;
          r23 = r18;
          if (r22) {
            r29 = r25.sidecarRestarts;
            r22 = globalThis;
            r22 = H.globalValue("HermesInternal");
            r28 = r22.concat;
            r27 = ")";
            r22 = "(";
            r23 = Reflect.apply(r28, r22, [r29, r27]);
          }
          r22 = globalThis;
          r22 = H.globalValue("HermesInternal");
          r22 = r22.concat;
          r21 = Reflect.apply(r22, r18, [r26, r23]);
        }
        r15.sidecar = r21;
        r3 = r25 == r2;
        r22 = void 0;
        if (!(r3)) {
          r22 = r25.portInUse;
        }
        r21 = r24;
        if (!(r22 === r2)) {
          r3 = r25 == r2;
          r22 = void 0;
          if (!(r3)) {
            r22 = r25.portInUse;
          }
          r21 = r24;
          if (!(r22 === r1)) {
            r22 = globalThis;
            r23 = H.globalValue("String");
            r22 = r25.portInUse;
            r21 = Reflect.apply(r23, r1, [r22]);
          }
        }
        r15.lanPort = r21;
        r3 = r25 == r2;
        r22 = void 0;
        if (!(r3)) {
          r22 = r25.relayEnabled;
        }
        r23 = "unknown";
        r21 = r23;
        if (!(r22 === r1)) {
          r26 = r25.relayEnabled;
          r22 = "disabled";
          if (r26) {
            r22 = "enabled";
          }
          r21 = r22;
        }
        r15.relay = r21;
        r3 = r25 == r2;
        r21 = void 0;
        if (!(r3)) {
          r21 = r25.tunnelState;
        }
        if (!(r21)) {
          r21 = r24;
        }
        r15.tunnel = r21;
        r3 = r25 == r2;
        r27 = void 0;
        if (!(r3)) {
          r27 = r25.mirrorOk;
        }
        r22 = "ok";
        r3 = true;
        r21 = r22;
        if (!(r27 === r3)) {
          r4 = false;
          r26 = r23;
          if (!(!(r27 === r4))) {
            r26 = "fail";
          }
          r21 = r26;
        }
        r15.mirror = r21;
        r4 = r25 == r2;
        r26 = void 0;
        if (!(r4)) {
          r26 = r25.faults;
        }
        r21 = r24;
        if (!(!(typeof r26 === "number"))) {
          r26 = globalThis;
          r26 = H.globalValue("String");
          r25 = r25.faults;
          r21 = Reflect.apply(r26, r1, [r25]);
        }
        r15.faults = r21;
        r21 = r13.channel;
        if (!(r21)) {
          r21 = r24;
        }
        r15.channel = r21;
        r21 = r13.networkType;
        if (!(r21)) {
          r21 = r24;
        }
        r15.network = r21;
        r27 = r13.sameLan;
        r21 = "yes";
        r25 = r21;
        if (!(r27 === r3)) {
          r4 = false;
          r26 = r23;
          if (!(!(r27 === r4))) {
            r26 = "no";
          }
          r25 = r26;
        }
        r15.sameLan = r25;
        r25 = r13.phoneIp;
        if (r25) {
          r27 = r13.phoneIp;
          r25 = r13.phoneSubnet;
          r26 = r18;
          if (r25) {
            r28 = r13.phoneSubnet;
            r25 = " / ";
            r26 = r25 + r28;
          }
          r25 = globalThis;
          r25 = H.globalValue("HermesInternal");
          r25 = r25.concat;
          r24 = Reflect.apply(r25, r18, [r27, r26]);
        }
        r15.ip = r24;
        r24 = r13.deviceReachable;
        if (!(r24 === r3)) {
          r3 = false;
          if (!(!(r24 === r3))) {
            r23 = "no";
          }
          r21 = r23;
        }
        r15.device = r21;
        r24 = r13.credentialOk;
        r21 = "fail";
        r23 = r21;
        if (r24) {
          r23 = r22;
        }
        r15.credential = r23;
        r24 = r13.serviceUp;
        r23 = r21;
        if (r24) {
          r23 = r22;
        }
        r15.service = r23;
        r23 = r13.portListening;
        if (r23) {
          r21 = r22;
        }
        r15.portListening = r21;
        if (!(typeof r12 === "function")) {
          r32 = "Trying to call a non-function";
          r12 = H.invalid(r32);
        }
        r12 = H.scope(null);
        r12[0] = r17;
        r21 = r17.reason;
        if (!(typeof r16 === "function")) {
          r32 = "Trying to call a non-function";
          r16 = H.invalid(r32);
        }
        r16 = r21;
        if (r16) {
          r19 = r19[8];
          r16 = r19[r21];
        }
        if (!(r16)) {
          r16 = "devices.network.unreachable";
        }
        r19 = r17.problems;
        r17 = r19.find;
        r12 = make29167(r12);
        r12 = Reflect.apply(r17, r19, [r12]);
        r2 = r12 == r2;
        r17 = void 0;
        if (!(r2)) {
          r17 = r12.label;
        }
        if (!(r17)) {
          r12 = "devices.channel.custom";
          r17 = Reflect.apply(r14, r1, [r12]);
        }
        r12 = {name: null};
        r12.name = r17;
        r17 = Reflect.apply(r14, r1, [r16, r12]);
        r12 = r20.length;
        r16 = r18;
        if (r12) {
          r19 = r20.join;
          r12 = ",";
          r21 = Reflect.apply(r19, r20, [r12]);
          r12 = globalThis;
          r12 = H.globalValue("HermesInternal");
          r20 = r12.concat;
          r19 = ")";
          r12 = " (";
          r16 = Reflect.apply(r20, r12, [r21, r19]);
        }
        r12 = globalThis;
        r12 = H.globalValue("HermesInternal");
        r12 = r12.concat;
        r12 = Reflect.apply(r12, r18, [r17, r16]);
        r15.verdict = r12;
        r12 = "devices.network.reportBlock";
        r12 = Reflect.apply(r14, r1, [r12, r15]);
        r15 = r13.routes;
        r13 = r15.map;
        r9 = make29157(r9);
        r31 = Reflect.apply(r13, r15, [r9]);
        r13 = [];
        r13[0] = r12;
        r12 = "netdiag.routes";
        r14 = Reflect.apply(r14, r1, [r12]);
        r12 = ":";
        r12 = r14 + r12;
        r13[1] = r12;
        r30 = 2;
        r32 = r13;
        r0 = H.append(r32, r31, r30);
        r9 = "kbSkill: dsh-mobile-kb (dir: dsh-mobile-plugin/config/agent-presets/standard/skills/dsh-mobile-kb/)";
        H.own(r13, r0, r9, true);
        r12 = r13.join;
        r9 = "\n";
        r8 = Reflect.apply(r12, r13, [r9]);
      }
      r11[2] = r8;
      r9 = r11.join;
      r8 = "\n\n";
      r11 = Reflect.apply(r9, r11, [r8]);
      r8 = r5[26];
      r8 = Reflect.apply(r6, r1, [r8]);
      r9 = r8.requestNewChatDraftForDevice;
      r8 = {deviceId: null, draft: null};
      r8.deviceId = r10;
      r10 = {text: null, attachments: null};
      r10.text = r11;
      r11 = [];
      r10.attachments = r11;
      r8.draft = r10;
      r8 = Reflect.apply(r9, r1, [r8]);
      r7 = r7[4];
      r7 = Reflect.apply(r7, r1, []);
      r5 = r5[27];
      r5 = Reflect.apply(r6, r1, [r5]);
      r5 = r5.requestDrawerClose;
      r5 = Reflect.apply(r5, r1, []);
      return r1;
    }, env);
  }

  // F29164
  function make29164(env) {
    return H.capture(function fn29164(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsx = value.jsx;
      const value2 = get_p[5];
      const get_Rect = value2.Rect;
      const value3 = {x: null, y: 0, width: null, height: null, fill: null, opacity: 0.28};
      value3.x = arg1;
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[8];
      const value7 = value4(value6);
      const get_LATENCY_FAILURE_TICK_WIDTH = value7.LATENCY_FAILURE_TICK_WIDTH;
      value3.width = get_LATENCY_FAILURE_TICK_WIDTH;
      const value8 = get_p[14];
      value3.height = value8;
      const value9 = env[5];
      const get_danger = value9.danger;
      value3.fill = get_danger;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value10 = Reflect.apply(get_concat, "outage-", [arg2]);
      return get_jsx(get_Rect, value3, value10);
    }, env);
  }

  // F29165
  function make29165(env) {
    return H.capture(function fn29165(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const get_jsxs = value.jsxs;
      const value2 = get_p[3];
      const get_View = value2.View;
      const value3 = {style: null, children: null};
      const value4 = get_p[21];
      const get_ledgerRow = value4.ledgerRow;
      value3.style = get_ledgerRow;
      const get_jsx = value.jsx;
      const value5 = get_p[6];
      const get_default = value5.default;
      const value6 = {style: null, children: null};
      const get_ledgerTime = value4.ledgerTime;
      const value7 = [];
      value7[0] = get_ledgerTime;
      const value8 = {color: null};
      const value9 = env[5];
      const get_textMuted = value9.textMuted;
      value8.color = get_textMuted;
      value7[1] = value8;
      value6.style = value7;
      const value10 = get_p[0];
      const value11 = get_p[1];
      const value12 = value11[28];
      const value13 = value10(value12);
      const get_formatMessageClock = value13.formatMessageClock;
      const get_at = arg1.at;
      const value14 = env[6];
      const value15 = get_formatMessageClock(get_at, value14);
      value6.children = value15;
      const value16 = get_jsx(get_default, value6);
      const value17 = [];
      value17[0] = value16;
      const get_jsx2 = value.jsx;
      const get_default2 = value5.default;
      const value18 = {style: null, numberOfLines: 1, children: null};
      const get_ledgerChannel = value4.ledgerChannel;
      const value19 = [];
      value19[0] = get_ledgerChannel;
      const value20 = {color: null};
      const get_text = value9.text;
      value20.color = get_text;
      value19[1] = value20;
      value18.style = value19;
      const value21 = env[13];
      const get_channel = arg1.channel;
      const get_kind = arg1.kind;
      const value22 = value21(get_channel, get_kind);
      value18.children = value22;
      const value23 = get_jsx2(get_default2, value18);
      value17[1] = value23;
      value3.children = value17;
      const get_at2 = arg1.at;
      const get_channel2 = arg1.channel;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value24 = Reflect.apply(get_concat, "", [get_at2, ":", get_channel2]);
      return get_jsxs(get_View, value3, value24);
    }, env);
  }

  // F29166 · onOpenReport
  function make29166(env) {
    return H.capture(function onOpenReport() {
      const value = env[4];
      value();
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[27];
      const value5 = value2(value4);
      const get_requestDrawerClose = value5.requestDrawerClose;
      get_requestDrawerClose();
      return void 0;
    }, env);
  }

  // F29167
  function make29167(env) {
    return H.capture(function fn29167(arg1) {
      const get_reason = arg1.reason;
      const value = env[0];
      const get_reason2 = value.reason;
      return get_reason === get_reason2;
    }, env);
  }

  // F35145
  function make35145(env) {
    return H.capture(function fn35145(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = arg1;
      r2 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.abs;
      r2 = env;
      r2 = r2[0];
      r3 = r1 - r2;
      r3 = Reflect.apply(r4, r5, [r3]);
      r0 = 0.5;
      if (!(!(r3 > r0))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F35146
  function make35146(env) {
    return H.capture(function fn35146(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r1 = env.p;
      r4 = r1[12];
      r2 = env;
      r2 = r2[6];
      r5 = r3.route;
      if (!(typeof r4 === "function")) {
        r8 = "Trying to call a non-function";
        r4 = H.invalid(r8);
      }
      r4 = r1[11];
      r4 = r4[r5];
      if (!(r4)) {
        r4 = r5;
      }
      r0 = void 0;
      r5 = Reflect.apply(r2, r0, [r4]);
      r1 = r1[13];
      r3 = r3.state;
      if (!(typeof r1 === "function")) {
        r8 = "Trying to call a non-function";
        r1 = H.invalid(r8);
      }
      r1 = "reachable";
      if (!(r3 === r1)) {
        r1 = "unreachable";
        if (!(r3 === r1)) {
          r1 = "missing";
          if (!(r3 === r1)) {
            r1 = "devices.network.unverified";
            r4 = Reflect.apply(r2, r0, [r1]);
          } else {
            r1 = "devices.network.missing";
            r4 = Reflect.apply(r2, r0, [r1]);
          }
        } else {
          r1 = "devices.network.unreachable";
          r4 = Reflect.apply(r2, r0, [r1]);
        }
      } else {
        r1 = "devices.network.reachable";
        r4 = Reflect.apply(r2, r0, [r1]);
      }
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r3 = r1.concat;
      r2 = ":";
      r1 = "";
      r1 = Reflect.apply(r3, r1, [r5, r2, r4]);
      return r1;
    }, env);
  }

  return make2810(void 0);
};
