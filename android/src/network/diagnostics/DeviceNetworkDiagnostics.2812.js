// Metro 2812 · DeviceNetworkDiagnostics
module.exports = function(H) {
  // F2813
  function make2813(env) {
    return H.capture(function module2812(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make18385(scope);
      scope[9] = make18387(void 0);
      scope[10] = make18388(scope);
      scope[11] = make18389(void 0);
      scope[12] = make18390(scope);
      scope[13] = make18391(void 0);
      scope[14] = make18392(void 0);
      scope[15] = make18393(void 0);
      scope[16] = make18394(void 0);
      scope[17] = make18395(void 0);
      scope[18] = make18396(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DeviceNetworkDiagnostics = make18386(scope);
      exports.ROUTES = void 0;
      exports.ROUTE_LABELS = void 0;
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
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      const value10 = dependencies[6];
      const imported7 = metroRequire(value10);
      const get_LINE_ORDER = imported7.LINE_ORDER;
      const get_filter = get_LINE_ORDER.filter;
      const value11 = make18397(void 0);
      const value12 = Reflect.apply(get_filter, get_LINE_ORDER, [value11]);
      exports.ROUTES = value12;
      scope[6] = value12;
      const value13 = {lan: "devices.channel.lan", direct: "devices.channel.direct", ipv6: "devices.network.routeIpv6", relay: "devices.channel.relay", tunnel: "devices.channel.tunnel", p2p: "devices.channel.p2p", tcp: "devices.channel.tcp", cloudflare: "devices.channel.cloudflare", custom: "devices.channel.custom"};
      exports.ROUTE_LABELS = value13;
      scope[7] = value13;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value14 = {diag: null, head: null, headTitle: null, chevronButton: null, chevron: null, title: null, body: null, item: null, row: null, label: null, value: null, note: null, verdict: null, section: null, actions: null, action: null, pill: null, actionText: null};
      const value15 = {marginTop: 12, borderTopWidth: null, paddingTop: 8};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value15.borderTopWidth = get_hairlineWidth;
      value14.diag = value15;
      const value16 = {flexDirection: "row", alignItems: "center", gap: 8, minHeight: 24};
      value14.head = value16;
      const value17 = {flex: 1, minWidth: 0, justifyContent: "center"};
      value14.headTitle = value17;
      const value18 = {alignItems: "center", justifyContent: "center"};
      value14.chevronButton = value18;
      const value19 = {width: 16, height: 16, alignItems: "center", justifyContent: "center"};
      value14.chevron = value19;
      const value20 = {fontSize: 12, fontWeight: "600"};
      value14.title = value20;
      const value21 = {marginTop: 4};
      value14.body = value21;
      const value22 = {paddingVertical: 2};
      value14.item = value22;
      const value23 = {flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", gap: 10};
      value14.row = value23;
      const value24 = {fontSize: 11, flexShrink: 1, minWidth: 0};
      value14.label = value24;
      const value25 = {fontSize: 12, fontWeight: "600", flexShrink: 1, minWidth: 0, textAlign: "right"};
      value14.value = value25;
      const value26 = {fontSize: 11, marginTop: 4};
      value14.note = value26;
      const value27 = {fontSize: 12, fontWeight: "700", marginTop: 6, lineHeight: 17};
      value14.verdict = value27;
      const value28 = {marginTop: 12};
      value14.section = value28;
      const value29 = {flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: 16, marginTop: 8, paddingTop: 4, paddingBottom: 0, borderTopWidth: null};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value29.borderTopWidth = get_hairlineWidth2;
      value14.actions = value29;
      const value30 = {flexDirection: "row", alignItems: "center", gap: 4};
      value14.action = value30;
      const value31 = {paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999};
      value14.pill = value31;
      const value32 = {fontSize: 12, fontWeight: "600"};
      value14.actionText = value32;
      const value33 = Reflect.apply(get_create, get_StyleSheet, [value14]);
      scope[19] = value33;
      return void 0;
    }, env);
  }

  // F18385 · DiagnosticRow
  function make18385(env) {
    return H.capture(function DiagnosticRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r5 = r9[0];
            r2 = r9[1];
            r3 = r2[7];
            r1 = void 0;
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.c;
            r0 = 19;
            r4 = Reflect.apply(r3, r1, [r0]);
            r3 = arg1;
            r3 = r3.row;
            r2 = r2[8];
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r7 = r2.colors;
            r5 = r4[0];
            r2 = r7.textSecondary;
            if (!(r5 === r2)) { block = 85; continue; }
            r5 = r4[1];
            block = 142; continue;
          case 85:
            r2 = r9[19];
            r6 = r2.label;
            r2 = [];
            r2[0] = r6;
            r6 = {color: null};
            r8 = r7.textSecondary;
            r6.color = r8;
            r2[1] = r6;
            r6 = r7.textSecondary;
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r2;
            r5 = r2;
          case 142:
            r6 = r4[2];
            r2 = r3.label;
            if (!(r6 === r2)) { block = 169; continue; }
            r2 = r4[3];
            if (!(r2 === r5)) { block = 169; continue; }
            r8 = r4[4];
            block = 241; continue;
          case 169:
            r2 = r9[5];
            r10 = r2.jsx;
            r2 = r9[4];
            r6 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r5;
            r11 = r3.label;
            r2.children = r11;
            r2 = Reflect.apply(r10, r1, [r6, r2]);
            r6 = r3.label;
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r5;
            r0 = 4;
            r4[r0] = r2;
            r8 = r2;
          case 241:
            r2 = r3.bad;
            if (r2) { block = 257; continue; }
            r5 = r7.text;
            block = 263; continue;
          case 257:
            r5 = r7.danger;
          case 263:
            r2 = r4[5];
            if (!(r2 === r5)) { block = 277; continue; }
            r6 = r4[6];
            block = 325; continue;
          case 277:
            r2 = r9[19];
            r10 = r2.value;
            r2 = [];
            r2[0] = r10;
            r10 = {color: null};
            r10.color = r5;
            r2[1] = r10;
            r0 = 5;
            r4[r0] = r5;
            r0 = 6;
            r4[r0] = r2;
            r6 = r2;
          case 325:
            r5 = r4[7];
            r2 = r3.value;
            if (!(r5 === r2)) { block = 352; continue; }
            r2 = r4[8];
            if (!(r2 === r6)) { block = 352; continue; }
            r5 = r4[9];
            block = 424; continue;
          case 352:
            r2 = r9[5];
            r11 = r2.jsx;
            r2 = r9[4];
            r10 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r6;
            r12 = r3.value;
            r2.children = r12;
            r2 = Reflect.apply(r11, r1, [r10, r2]);
            r10 = r3.value;
            r0 = 7;
            r4[r0] = r10;
            r0 = 8;
            r4[r0] = r6;
            r0 = 9;
            r4[r0] = r2;
            r5 = r2;
          case 424:
            r2 = r4[10];
            if (!(r2 === r8)) { block = 446; continue; }
            r2 = r4[11];
            if (!(r2 === r5)) { block = 446; continue; }
            r6 = r4[12];
            block = 529; continue;
          case 446:
            r2 = r9[5];
            r11 = r2.jsxs;
            r2 = r9[3];
            r10 = r2.View;
            r2 = {style: null, children: null};
            r12 = r9[19];
            r12 = r12.row;
            r2.style = r12;
            r12 = [];
            r12[0] = r8;
            r12[1] = r5;
            r2.children = r12;
            r2 = Reflect.apply(r11, r1, [r10, r2]);
            r0 = 10;
            r4[r0] = r8;
            r0 = 11;
            r4[r0] = r5;
            r0 = 12;
            r4[r0] = r2;
            r6 = r2;
          case 529:
            r5 = r4[13];
            r2 = r7.textMuted;
            if (!(r5 === r2)) { block = 565; continue; }
            r5 = r4[14];
            r2 = r3.note;
            if (!(r5 === r2)) { block = 565; continue; }
            r5 = r4[15];
            block = 692; continue;
          case 565:
            r8 = r3.note;
            r2 = null;
            if (!r8) { block = 657; continue; }
            r8 = r9[5];
            r11 = r8.jsx;
            r8 = r9[4];
            r10 = r8.default;
            r8 = {style: null, selectable: true, children: null};
            r12 = r9[19];
            r13 = r12.note;
            r12 = [];
            r12[0] = r13;
            r13 = {color: null};
            r14 = r7.textMuted;
            r13.color = r14;
            r12[1] = r13;
            r8.style = r12;
            r12 = r3.note;
            r8.children = r12;
            r2 = Reflect.apply(r11, r1, [r10, r8]);
          case 657:
            r7 = r7.textMuted;
            r0 = 13;
            r4[r0] = r7;
            r3 = r3.note;
            r0 = 14;
            r4[r0] = r3;
            r0 = 15;
            r4[r0] = r2;
            r5 = r2;
          case 692:
            r2 = r4[16];
            if (!(r2 === r6)) { block = 714; continue; }
            r2 = r4[17];
            if (!(r2 === r5)) { block = 714; continue; }
            r2 = r4[18];
            block = 797; continue;
          case 714:
            r3 = r9[5];
            r8 = r3.jsxs;
            r3 = r9[3];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r9 = r9[19];
            r9 = r9.item;
            r3.style = r9;
            r9 = [];
            r9[0] = r6;
            r9[1] = r5;
            r3.children = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 16;
            r4[r0] = r6;
            r0 = 17;
            r4[r0] = r5;
            r0 = 18;
            r4[r0] = r3;
            r2 = r3;
          case 797:
            return r2;
        }
      }
    }, env);
  }

  // F18386 · DeviceNetworkDiagnostics
  function make18386(env) {
    return H.capture(function DeviceNetworkDiagnostics(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, r59, r60, r61, r62, r63, r64, r65, r66, r67, r68, r69;
      var r70, r71, r72, r73, r74, r75, r76, r77, r78, r79, r80, r81, r82, r83;
      var r84, r85, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r28 = H.scope(env);
            r11 = arg1;
            r69 = r9[0];
            r66 = r9[1];
            r8 = r66[7];
            r3 = void 0;
            r8 = Reflect.apply(r69, r3, [r8]);
            r8 = r8.c;
            r1 = 239;
            r10 = Reflect.apply(r8, r3, [r1]);
            r20 = r11.visible;
            r28[0] = r20;
            r58 = r11.deviceId;
            r28[1] = r58;
            r57 = r11.deviceName;
            r28[2] = r57;
            r14 = r11.channelLabel;
            r28[3] = r14;
            r61 = r11.api;
            r28[4] = r61;
            r49 = r11.stats;
            r8 = r11.autoOpen;
            r59 = r11.credential;
            r28[5] = r59;
            r52 = r11.onOpenReport;
            r28[6] = r52;
            r7 = false;
            r23 = false;
            if (r8 === r3) { block = 131; continue; }
            r23 = r8;
          case 131:
            r28[7] = r23;
            r8 = r66[9];
            r8 = Reflect.apply(r69, r3, [r8]);
            r8 = r8.useT;
            r16 = Reflect.apply(r8, r3, []);
            r28[8] = r16;
            r8 = r66[8];
            r8 = Reflect.apply(r69, r3, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r3, []);
            r19 = r8.colors;
            r28[9] = r19;
            r8 = r9[2];
            r11 = r8.useState;
            r12 = Reflect.apply(r11, r3, [r7]);
            r13 = r12;
            r11 = H.begin(r13);
            r12 = r13;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r15 = r11;
            r5 = r15 === r3;
            r18 = void 0;
            if (r5) { block = 226; continue; }
            r18 = r12;
          case 226:
            r28[10] = r18;
            r12 = void 0;
            if (r5) { block = 260; continue; }
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r15 = r11;
            r4 = r15 === r3;
            r12 = void 0;
            r5 = r4;
            if (r4) { block = 260; continue; }
            r12 = r13;
            r5 = r4;
          case 260:
            r28[11] = r12;
            if (r5) { block = 270; continue; }
            H.close(r11, false);
          case 270:
            r11 = r8.useState;
            r1 = 0;
            r12 = Reflect.apply(r11, r3, [r1]);
            r13 = r12;
            r11 = H.begin(r13);
            r12 = r13;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r15 = r11;
            r5 = r15 === r3;
            r21 = void 0;
            if (r5) { block = 310; continue; }
            r21 = r12;
          case 310:
            r12 = void 0;
            if (r5) { block = 340; continue; }
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r15 = r11;
            r4 = r15 === r3;
            r12 = void 0;
            r5 = r4;
            if (r4) { block = 340; continue; }
            r12 = r13;
            r5 = r4;
          case 340:
            r28[12] = r12;
            if (r5) { block = 350; continue; }
            H.close(r11, false);
          case 350:
            r11 = r8.useState;
            r5 = null;
            r12 = Reflect.apply(r11, r3, [r5]);
            r13 = r12;
            r11 = H.begin(r13);
            r12 = r13;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r15 = r11;
            r4 = r15 === r3;
            r54 = void 0;
            if (r4) { block = 390; continue; }
            r54 = r12;
          case 390:
            r28[13] = r54;
            r12 = void 0;
            if (r4) { block = 424; continue; }
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r15 = r11;
            r6 = r15 === r3;
            r12 = void 0;
            r4 = r6;
            if (r6) { block = 424; continue; }
            r12 = r13;
            r4 = r6;
          case 424:
            r28[14] = r12;
            if (r4) { block = 434; continue; }
            H.close(r11, false);
          case 434:
            r11 = r8.useState;
            r36 = "loading";
            r12 = Reflect.apply(r11, r3, [r36]);
            r13 = r12;
            r11 = H.begin(r13);
            r12 = r13;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r15 = r11;
            r4 = r15 === r3;
            r50 = void 0;
            if (r4) { block = 476; continue; }
            r50 = r12;
          case 476:
            r12 = void 0;
            if (r4) { block = 506; continue; }
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r15 = r11;
            r6 = r15 === r3;
            r12 = void 0;
            r4 = r6;
            if (r6) { block = 506; continue; }
            r12 = r13;
            r4 = r6;
          case 506:
            r28[15] = r12;
            if (r4) { block = 516; continue; }
            H.close(r11, false);
          case 516:
            r12 = r10[0];
            r38 = globalThis;
            r13 = H.globalValue("Symbol");
            r11 = r13.for;
            r45 = "react.memo_cache_sentinel";
            r11 = Reflect.apply(r11, r13, [r45]);
            if (r12 === r11) { block = 552; continue; }
            r12 = r10[0];
            block = 563; continue;
          case 552:
            r11 = [];
            r10[r1] = r11;
            r12 = r11;
          case 563:
            r11 = r8.useState;
            r12 = Reflect.apply(r11, r3, [r12]);
            r13 = r12;
            r11 = H.begin(r13);
            r12 = r13;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r15 = r11;
            r4 = r15 === r3;
            r51 = void 0;
            if (r4) { block = 601; continue; }
            r51 = r12;
          case 601:
            r28[16] = r51;
            r12 = void 0;
            if (r4) { block = 635; continue; }
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r15 = r11;
            r6 = r15 === r3;
            r12 = void 0;
            r4 = r6;
            if (r6) { block = 635; continue; }
            r12 = r13;
            r4 = r6;
          case 635:
            r28[17] = r12;
            if (r4) { block = 645; continue; }
            H.close(r11, false);
          case 645:
            r11 = r8.useState;
            r12 = Reflect.apply(r11, r3, [r5]);
            r13 = r12;
            r11 = H.begin(r13);
            r12 = r13;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r15 = r11;
            r4 = r15 === r3;
            r56 = void 0;
            if (r4) { block = 683; continue; }
            r56 = r12;
          case 683:
            r28[18] = r56;
            r12 = void 0;
            if (r4) { block = 717; continue; }
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r15 = r11;
            r6 = r15 === r3;
            r12 = void 0;
            r4 = r6;
            if (r6) { block = 717; continue; }
            r12 = r13;
            r4 = r6;
          case 717:
            r28[19] = r12;
            if (r4) { block = 727; continue; }
            H.close(r11, false);
          case 727:
            r11 = r8.useState;
            r12 = Reflect.apply(r11, r3, [r7]);
            r13 = r12;
            r11 = H.begin(r13);
            r12 = r13;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r15 = r11;
            r4 = r15 === r3;
            r55 = void 0;
            if (r4) { block = 765; continue; }
            r55 = r12;
          case 765:
            r12 = void 0;
            if (r4) { block = 795; continue; }
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r15 = r11;
            r6 = r15 === r3;
            r12 = void 0;
            r4 = r6;
            if (r6) { block = 795; continue; }
            r12 = r13;
            r4 = r6;
          case 795:
            r28[20] = r12;
            if (r4) { block = 805; continue; }
            H.close(r11, false);
          case 805:
            r11 = r8.useState;
            r39 = "";
            r12 = Reflect.apply(r11, r3, [r39]);
            r13 = r12;
            r11 = H.begin(r13);
            r12 = r13;
            step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
            r15 = r11;
            r4 = r15 === r3;
            r53 = void 0;
            if (r4) { block = 847; continue; }
            r53 = r12;
          case 847:
            r12 = void 0;
            if (r4) { block = 877; continue; }
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r15 = r11;
            r6 = r15 === r3;
            r12 = void 0;
            r4 = r6;
            if (r6) { block = 877; continue; }
            r12 = r13;
            r4 = r6;
          case 877:
            r28[21] = r12;
            if (r4) { block = 887; continue; }
            H.close(r11, false);
          case 887:
            r11 = r8.useState;
            r12 = Reflect.apply(r11, r3, [r7]);
            r15 = r12;
            r11 = H.begin(r15);
            r12 = r15;
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r12 = r11;
            r4 = r12 === r3;
            r12 = void 0;
            if (r4) { block = 925; continue; }
            r12 = r13;
          case 925:
            r13 = void 0;
            if (r4) { block = 955; continue; }
            step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
            r17 = r11;
            r6 = r17 === r3;
            r13 = void 0;
            r4 = r6;
            if (r6) { block = 955; continue; }
            r13 = r15;
            r4 = r6;
          case 955:
            r28[22] = r13;
            if (r4) { block = 965; continue; }
            H.close(r11, false);
          case 965:
            r11 = r8.useState;
            r13 = Reflect.apply(r11, r3, [r7]);
            r15 = r13;
            r11 = H.begin(r15);
            r13 = r15;
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r17 = r11;
            r4 = r17 === r3;
            r17 = void 0;
            if (r4) { block = 1003; continue; }
            r17 = r13;
          case 1003:
            r28[23] = r17;
            r13 = void 0;
            if (r4) { block = 1037; continue; }
            step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
            r22 = r11;
            r6 = r22 === r3;
            r13 = void 0;
            r4 = r6;
            if (r6) { block = 1037; continue; }
            r13 = r15;
            r4 = r6;
          case 1037:
            r28[24] = r13;
            if (r4) { block = 1047; continue; }
            H.close(r11, false);
          case 1047:
            r11 = r8.useState;
            r13 = Reflect.apply(r11, r3, [r1]);
            r15 = r13;
            r11 = H.begin(r15);
            r13 = r15;
            step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
            r22 = r11;
            r4 = r22 === r3;
            r60 = void 0;
            if (r4) { block = 1085; continue; }
            r60 = r13;
          case 1085:
            r28[25] = r60;
            r13 = void 0;
            if (r4) { block = 1119; continue; }
            step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
            r22 = r11;
            r6 = r22 === r3;
            r13 = void 0;
            r4 = r6;
            if (r6) { block = 1119; continue; }
            r13 = r15;
            r4 = r6;
          case 1119:
            r28[26] = r13;
            if (r4) { block = 1129; continue; }
            H.close(r11, false);
          case 1129:
            r11 = r8.useRef;
            r4 = true;
            r11 = Reflect.apply(r11, r3, [r4]);
            r28[27] = r11;
            r11 = r10[1];
            if (!(r11 === r20)) { block = 1163; continue; }
            r15 = r10[2];
            r13 = r10[3];
            block = 1203; continue;
          case 1163:
            r11 = make29171(r28);
            r22 = [];
            r22[0] = r20;
            r0 = 1;
            r10[r0] = r20;
            r0 = 2;
            r10[r0] = r11;
            r0 = 3;
            r10[r0] = r22;
            r13 = r22;
            r15 = r11;
          case 1203:
            r11 = r8.useEffect;
            r11 = Reflect.apply(r11, r3, [r15, r13]);
            r11 = r10[4];
            if (!(r11 === r23)) { block = 1240; continue; }
            r11 = r10[5];
            if (!(r11 === r20)) { block = 1240; continue; }
            r15 = r10[6];
            r13 = r10[7];
            block = 1291; continue;
          case 1240:
            r11 = make29172(r28);
            r22 = [];
            r22[0] = r20;
            r22[1] = r23;
            r0 = 4;
            r10[r0] = r23;
            r0 = 5;
            r10[r0] = r20;
            r0 = 6;
            r10[r0] = r11;
            r0 = 7;
            r10[r0] = r22;
            r13 = r22;
            r15 = r11;
          case 1291:
            r11 = r8.useEffect;
            r11 = Reflect.apply(r11, r3, [r15, r13]);
            r11 = r10[8];
            if (!(r11 === r61)) { block = 1340; continue; }
            r11 = r10[9];
            if (!(r11 === r18)) { block = 1340; continue; }
            r11 = r10[10];
            if (!(r11 === r16)) { block = 1340; continue; }
            r11 = r10[11];
            if (!(r11 === r20)) { block = 1340; continue; }
            r15 = r10[12];
            block = 1383; continue;
          case 1340:
            r11 = make29173(r28);
            r0 = 8;
            r10[r0] = r61;
            r0 = 9;
            r10[r0] = r18;
            r0 = 10;
            r10[r0] = r16;
            r0 = 11;
            r10[r0] = r20;
            r0 = 12;
            r10[r0] = r11;
            r15 = r11;
          case 1383:
            r11 = r10[13];
            if (!(r11 === r61)) { block = 1445; continue; }
            r11 = r10[14];
            if (!(r11 === r59)) { block = 1445; continue; }
            r11 = r10[15];
            if (!(r11 === r58)) { block = 1445; continue; }
            r11 = r10[16];
            if (!(r11 === r18)) { block = 1445; continue; }
            r11 = r10[17];
            if (!(r11 === r21)) { block = 1445; continue; }
            r11 = r10[18];
            if (!(r11 === r16)) { block = 1445; continue; }
            r11 = r10[19];
            if (!(r11 === r20)) { block = 1445; continue; }
            r13 = r10[20];
            block = 1536; continue;
          case 1445:
            r11 = [];
            r11[0] = r20;
            r11[1] = r18;
            r11[2] = r58;
            r11[3] = r61;
            r11[4] = r21;
            r11[5] = r16;
            r11[6] = r59;
            r0 = 13;
            r10[r0] = r61;
            r0 = 14;
            r10[r0] = r59;
            r0 = 15;
            r10[r0] = r58;
            r0 = 16;
            r10[r0] = r18;
            r0 = 17;
            r10[r0] = r21;
            r0 = 18;
            r10[r0] = r16;
            r0 = 19;
            r10[r0] = r20;
            r0 = 20;
            r10[r0] = r11;
            r13 = r11;
          case 1536:
            r11 = r8.useEffect;
            r11 = Reflect.apply(r11, r3, [r15, r13]);
            r13 = r10[21];
            r11 = r61.session;
            if (!(r13 === r11)) { block = 1630; continue; }
            r11 = r10[22];
            if (!(r11 === r14)) { block = 1630; continue; }
            r11 = r10[23];
            if (!(r11 === r60)) { block = 1630; continue; }
            r11 = r10[24];
            if (!(r11 === r59)) { block = 1630; continue; }
            r11 = r10[25];
            if (!(r11 === r58)) { block = 1630; continue; }
            r11 = r10[26];
            if (!(r11 === r56)) { block = 1630; continue; }
            r11 = r10[27];
            if (!(r11 === r54)) { block = 1630; continue; }
            r11 = r10[28];
            if (!(r11 === r51)) { block = 1630; continue; }
            r11 = r10[29];
            if (!(r11 === r17)) { block = 1630; continue; }
            r13 = r10[30];
            block = 1713; continue;
          case 1630:
            r11 = make29174(r28);
            r15 = r61.session;
            r0 = 21;
            r10[r0] = r15;
            r0 = 22;
            r10[r0] = r14;
            r0 = 23;
            r10[r0] = r60;
            r0 = 24;
            r10[r0] = r59;
            r0 = 25;
            r10[r0] = r58;
            r0 = 26;
            r10[r0] = r56;
            r0 = 27;
            r10[r0] = r54;
            r0 = 28;
            r10[r0] = r51;
            r0 = 29;
            r10[r0] = r17;
            r0 = 30;
            r10[r0] = r11;
            r13 = r11;
          case 1713:
            r11 = r10[31];
            if (!(r11 === r61)) { block = 1783; continue; }
            r11 = r10[32];
            if (!(r11 === r60)) { block = 1783; continue; }
            r11 = r10[33];
            if (!(r11 === r59)) { block = 1783; continue; }
            r11 = r10[34];
            if (!(r11 === r58)) { block = 1783; continue; }
            r11 = r10[35];
            if (!(r11 === r56)) { block = 1783; continue; }
            r11 = r10[36];
            if (!(r11 === r54)) { block = 1783; continue; }
            r11 = r10[37];
            if (!(r11 === r51)) { block = 1783; continue; }
            r11 = r10[38];
            if (!(r11 === r17)) { block = 1783; continue; }
            r11 = r10[39];
            block = 1885; continue;
          case 1783:
            r14 = [];
            r14[0] = r17;
            r14[1] = r60;
            r14[2] = r51;
            r14[3] = r56;
            r14[4] = r58;
            r14[5] = r61;
            r14[6] = r54;
            r14[7] = r59;
            r0 = 31;
            r10[r0] = r61;
            r0 = 32;
            r10[r0] = r60;
            r0 = 33;
            r10[r0] = r59;
            r0 = 34;
            r10[r0] = r58;
            r0 = 35;
            r10[r0] = r56;
            r0 = 36;
            r10[r0] = r54;
            r0 = 37;
            r10[r0] = r51;
            r0 = 38;
            r10[r0] = r17;
            r0 = 39;
            r10[r0] = r14;
            r11 = r14;
          case 1885:
            r8 = r8.useEffect;
            r8 = Reflect.apply(r8, r3, [r13, r11]);
            r11 = r10[40];
            r8 = r61.session;
            r8 = r8.customRoutes;
            if (!(r11 === r8)) { block = 2258; continue; }
            r11 = r10[41];
            r8 = r61.session;
            r8 = r8.hostCloudflare;
            if (!(r11 === r8)) { block = 2258; continue; }
            r8 = r10[42];
            if (!(r8 === r60)) { block = 2258; continue; }
            r11 = r10[43];
            r8 = r19.border;
            if (!(r11 === r8)) { block = 2258; continue; }
            r11 = r10[44];
            r8 = r19.danger;
            if (!(r11 === r8)) { block = 2258; continue; }
            r11 = r10[45];
            r8 = r19.menuBorder;
            if (!(r11 === r8)) { block = 2258; continue; }
            r11 = r10[46];
            r8 = r19.text;
            if (!(r11 === r8)) { block = 2258; continue; }
            r11 = r10[47];
            r8 = r19.textMuted;
            if (!(r11 === r8)) { block = 2258; continue; }
            r11 = r10[48];
            r8 = r19.textSecondary;
            if (!(r11 === r8)) { block = 2258; continue; }
            r8 = r10[49];
            if (!(r8 === r59)) { block = 2258; continue; }
            r8 = r10[50];
            if (!(r8 === r58)) { block = 2258; continue; }
            r8 = r10[51];
            if (!(r8 === r57)) { block = 2258; continue; }
            r8 = r10[52];
            if (!(r8 === r56)) { block = 2258; continue; }
            r8 = r10[53];
            if (!(r8 === r55)) { block = 2258; continue; }
            r8 = r10[54];
            if (!(r8 === r54)) { block = 2258; continue; }
            r8 = r10[55];
            if (!(r8 === r53)) { block = 2258; continue; }
            r8 = r10[56];
            if (!(r8 === r52)) { block = 2258; continue; }
            r8 = r10[57];
            if (!(r8 === r18)) { block = 2258; continue; }
            r8 = r10[58];
            if (!(r8 === r51)) { block = 2258; continue; }
            r8 = r10[59];
            if (!(r8 === r17)) { block = 2258; continue; }
            r8 = r10[60];
            if (!(r8 === r50)) { block = 2258; continue; }
            r8 = r10[61];
            if (!(r8 === r49)) { block = 2258; continue; }
            r8 = r10[62];
            if (!(r8 === r16)) { block = 2258; continue; }
            r34 = r10[63];
            r15 = r10[64];
            r33 = r10[65];
            r32 = r10[66];
            r31 = r10[67];
            r30 = r10[68];
            r29 = r10[69];
            r27 = r10[70];
            r26 = r10[71];
            r25 = r10[72];
            r24 = r10[73];
            r23 = r10[74];
            r22 = r10[75];
            r21 = r10[76];
            r20 = r10[77];
            r14 = r10[78];
            r13 = r10[79];
            block = 6718; continue;
          case 2258:
            r11 = r51.filter;
            r8 = r9[17];
            r8 = Reflect.apply(r11, r51, [r8]);
            r28[28] = r8;
            r8 = r10[80];
            if (!(r8 === r56)) { block = 2298; continue; }
            r8 = r10[81];
            if (!(r8 === r16)) { block = 2298; continue; }
            r11 = r10[82];
            block = 2327; continue;
          case 2298:
            r8 = make29175(r28);
            r0 = 80;
            r10[r0] = r56;
            r0 = 81;
            r10[r0] = r16;
            r0 = 82;
            r10[r0] = r8;
            r11 = r8;
          case 2327:
            r28[29] = r11;
            r8 = r10[83];
            if (!(r8 === r56)) { block = 2361; continue; }
            r8 = r10[84];
            if (!(r8 === r11)) { block = 2361; continue; }
            r8 = r10[85];
            if (!(r8 === r16)) { block = 2361; continue; }
            r62 = r10[86];
            block = 2397; continue;
          case 2361:
            r8 = make29176(r28);
            r0 = 83;
            r10[r0] = r56;
            r0 = 84;
            r10[r0] = r11;
            r0 = 85;
            r10[r0] = r16;
            r0 = 86;
            r10[r0] = r8;
            r62 = r8;
          case 2397:
            r28[30] = r62;
            r8 = r10[87];
            if (!(r8 === r56)) { block = 2423; continue; }
            r8 = r10[88];
            if (!(r8 === r51)) { block = 2423; continue; }
            r46 = r10[89];
            block = 2468; continue;
          case 2423:
            r8 = r56 === r7;
            if (!r8) { block = 2444; continue; }
            r35 = r51.some;
            r11 = r9[16];
            r8 = Reflect.apply(r35, r51, [r11]);
          case 2444:
            r0 = 87;
            r10[r0] = r56;
            r0 = 88;
            r10[r0] = r51;
            r0 = 89;
            r10[r0] = r8;
            r46 = r8;
          case 2468:
            r8 = r66[17];
            r8 = Reflect.apply(r69, r3, [r8]);
            r35 = r8.deviceDiagnosticRows;
            r8 = r61.session;
            r74 = r8.hostCloudflare;
            r8 = r61.session;
            r73 = r8.customRoutes;
            r4 = r50 === r36;
            r78 = void 0;
            r77 = r54;
            r76 = r49;
            r75 = r16;
            r72 = r4;
            r35 = Reflect.apply(r35, r78, [r77, r76, r75, r74, r73, r72]);
            r11 = r35.map;
            r8 = make29177(r28);
            r35 = Reflect.apply(r11, r35, [r8]);
            r11 = r10[90];
            r8 = r61.session;
            r36 = r8.hostCloudflare;
            r6 = r36 == r5;
            r8 = void 0;
            if (r6) { block = 2571; continue; }
            r8 = r36.enabled;
          case 2571:
            if (!(r11 === r8)) { block = 2581; continue; }
            r11 = r10[91];
            block = 2628; continue;
          case 2581:
            r8 = r61.session;
            r8 = r8.hostCloudflare;
            r6 = r8 == r5;
            r36 = void 0;
            if (r6) { block = 2606; continue; }
            r36 = r8.enabled;
          case 2606:
            r8 = make29178(r28);
            r0 = 90;
            r10[r0] = r36;
            r0 = 91;
            r10[r0] = r8;
            r11 = r8;
          case 2628:
            r8 = r35.filter;
            r63 = Reflect.apply(r8, r35, [r11]);
            r65 = r9[6];
            r11 = r65.filter;
            r8 = make29179(r28);
            r43 = Reflect.apply(r11, r65, [r8]);
            r11 = r35.filter;
            r8 = r9[15];
            r41 = Reflect.apply(r11, r35, [r8]);
            r11 = "direct";
            r8 = "no-network";
            if (!(r50 === r8)) { block = 2688; continue; }
            r11 = r8;
          case 2688:
            r8 = r10[92];
            if (!(r8 === r59)) { block = 2726; continue; }
            r8 = r10[93];
            if (!(r8 === r54)) { block = 2726; continue; }
            r8 = r10[94];
            if (!(r8 === r11)) { block = 2726; continue; }
            r8 = r10[95];
            if (!(r8 === r16)) { block = 2726; continue; }
            r44 = r10[96];
            block = 2811; continue;
          case 2726:
            r8 = null;
            if (r59) { block = 2773; continue; }
            r35 = r66[17];
            r35 = Reflect.apply(r69, r3, [r35]);
            r36 = r35.deviceSelfCheckVerdict;
            r35 = {outcome: null, diagnostics: null, reported: 0, t: null};
            r35.outcome = r11;
            r35.diagnostics = r54;
            r35.t = r16;
            r8 = Reflect.apply(r36, r3, [r35]);
          case 2773:
            r0 = 92;
            r10[r0] = r59;
            r0 = 93;
            r10[r0] = r54;
            r0 = 94;
            r10[r0] = r11;
            r0 = 95;
            r10[r0] = r16;
            r0 = 96;
            r10[r0] = r8;
            r44 = r8;
          case 2811:
            r8 = r9[3];
            r11 = r8.View;
            r36 = r10[97];
            r35 = r19.border;
            if (!(r36 === r35)) { block = 2839; continue; }
            r47 = r10[98];
            block = 2898; continue;
          case 2839:
            r35 = r9[19];
            r36 = r35.diag;
            r35 = [];
            r35[0] = r36;
            r36 = {borderTopColor: null};
            r37 = r19.border;
            r36.borderTopColor = r37;
            r35[1] = r36;
            r36 = r19.border;
            r0 = 97;
            r10[r0] = r36;
            r0 = 98;
            r10[r0] = r35;
            r47 = r35;
          case 2898:
            r36 = r10[99];
            r37 = H.globalValue("Symbol");
            r35 = r37.for;
            r35 = Reflect.apply(r35, r37, [r45]);
            if (r36 === r35) { block = 2928; continue; }
            r67 = r10[99];
            block = 2943; continue;
          case 2928:
            r35 = make29180(r28);
            r0 = 99;
            r10[r0] = r35;
            r67 = r35;
          case 2943:
            r35 = r10[100];
            if (!(r35 === r18)) { block = 2957; continue; }
            r42 = r10[101];
            block = 2984; continue;
          case 2957:
            r35 = {expanded: null};
            r35.expanded = r18;
            r0 = 100;
            r10[r0] = r18;
            r0 = 101;
            r10[r0] = r35;
            r42 = r35;
          case 2984:
            r35 = r10[102];
            if (!(r35 === r16)) { block = 2998; continue; }
            r40 = r10[103];
            block = 3024; continue;
          case 2998:
            r35 = "drawer.device.net.diag";
            r35 = Reflect.apply(r16, r3, [r35]);
            r0 = 102;
            r10[r0] = r16;
            r0 = 103;
            r10[r0] = r35;
            r40 = r35;
          case 3024:
            r36 = r10[104];
            r35 = r19.text;
            if (!(r36 === r35)) { block = 3043; continue; }
            r48 = r10[105];
            block = 3101; continue;
          case 3043:
            r35 = r9[19];
            r36 = r35.title;
            r35 = [];
            r35[0] = r36;
            r36 = {color: null};
            r37 = r19.text;
            r36.color = r37;
            r35[1] = r36;
            r36 = r19.text;
            r0 = 104;
            r10[r0] = r36;
            r0 = 105;
            r10[r0] = r35;
            r48 = r35;
          case 3101:
            r35 = r10[106];
            if (!(r35 === r16)) { block = 3115; continue; }
            r37 = r10[107];
            block = 3141; continue;
          case 3115:
            r35 = "drawer.device.net.diag";
            r35 = Reflect.apply(r16, r3, [r35]);
            r0 = 106;
            r10[r0] = r16;
            r0 = 107;
            r10[r0] = r35;
            r37 = r35;
          case 3141:
            r35 = r10[108];
            if (!(r35 === r48)) { block = 3163; continue; }
            r35 = r10[109];
            if (!(r35 === r37)) { block = 3163; continue; }
            r36 = r10[110];
            block = 3225; continue;
          case 3163:
            r35 = r9[5];
            r68 = r35.jsx;
            r35 = r9[4];
            r64 = r35.default;
            r35 = {style: null, children: null};
            r35.style = r48;
            r35.children = r37;
            r35 = Reflect.apply(r68, r3, [r64, r35]);
            r0 = 108;
            r10[r0] = r48;
            r0 = 109;
            r10[r0] = r37;
            r0 = 110;
            r10[r0] = r35;
            r36 = r35;
          case 3225:
            r35 = r10[111];
            if (!(r35 === r42)) { block = 3255; continue; }
            r35 = r10[112];
            if (!(r35 === r40)) { block = 3255; continue; }
            r35 = r10[113];
            if (!(r35 === r36)) { block = 3255; continue; }
            r37 = r10[114];
            block = 3347; continue;
          case 3255:
            r35 = r9[5];
            r64 = r35.jsx;
            r48 = r8.TouchableOpacity;
            r35 = {style: null, onPress: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
            r68 = r9[19];
            r68 = r68.headTitle;
            r35.style = r68;
            r35.onPress = r67;
            r35.accessibilityState = r42;
            r35.accessibilityLabel = r40;
            r35.children = r36;
            r35 = Reflect.apply(r64, r3, [r48, r35]);
            r0 = 111;
            r10[r0] = r42;
            r0 = 112;
            r10[r0] = r40;
            r0 = 113;
            r10[r0] = r36;
            r0 = 114;
            r10[r0] = r35;
            r37 = r35;
          case 3347:
            r36 = r10[115];
            r35 = r19.menuBorder;
            if (!(r36 === r35)) { block = 3367; continue; }
            r64 = r10[116];
            block = 3437; continue;
          case 3367:
            r36 = r9[19];
            r40 = r36.action;
            r35 = [];
            r35[0] = r40;
            r36 = r36.pill;
            r35[1] = r36;
            r36 = {backgroundColor: null};
            r40 = r19.menuBorder;
            r36.backgroundColor = r40;
            r35[2] = r36;
            r36 = r19.menuBorder;
            r0 = 115;
            r10[r0] = r36;
            r0 = 116;
            r10[r0] = r35;
            r64 = r35;
          case 3437:
            r35 = r10[117];
            if (!(r35 === r58)) { block = 3467; continue; }
            r35 = r10[118];
            if (!(r35 === r57)) { block = 3467; continue; }
            r35 = r10[119];
            if (!(r35 === r52)) { block = 3467; continue; }
            r48 = r10[120];
            block = 3503; continue;
          case 3467:
            r35 = make29181(r28);
            r0 = 117;
            r10[r0] = r58;
            r0 = 118;
            r10[r0] = r57;
            r0 = 119;
            r10[r0] = r52;
            r0 = 120;
            r10[r0] = r35;
            r48 = r35;
          case 3503:
            r35 = r10[121];
            if (!(r35 === r16)) { block = 3517; continue; }
            r42 = r10[122];
            block = 3543; continue;
          case 3517:
            r35 = "netdiag.report.entry";
            r35 = Reflect.apply(r16, r3, [r35]);
            r0 = 121;
            r10[r0] = r16;
            r0 = 122;
            r10[r0] = r35;
            r42 = r35;
          case 3543:
            r36 = r10[123];
            r35 = r19.textSecondary;
            if (!(r36 === r35)) { block = 3562; continue; }
            r67 = r10[124];
            block = 3621; continue;
          case 3562:
            r35 = r9[19];
            r36 = r35.actionText;
            r35 = [];
            r35[0] = r36;
            r36 = {color: null};
            r40 = r19.textSecondary;
            r36.color = r40;
            r35[1] = r36;
            r36 = r19.textSecondary;
            r0 = 123;
            r10[r0] = r36;
            r0 = 124;
            r10[r0] = r35;
            r67 = r35;
          case 3621:
            r35 = r10[125];
            if (!(r35 === r16)) { block = 3635; continue; }
            r36 = r10[126];
            block = 3661; continue;
          case 3635:
            r35 = "netdiag.report.entry";
            r35 = Reflect.apply(r16, r3, [r35]);
            r0 = 125;
            r10[r0] = r16;
            r0 = 126;
            r10[r0] = r35;
            r36 = r35;
          case 3661:
            r35 = r10[127];
            if (!(r35 === r67)) { block = 3683; continue; }
            r35 = r10[128];
            if (!(r35 === r36)) { block = 3683; continue; }
            r40 = r10[129];
            block = 3745; continue;
          case 3683:
            r35 = r9[5];
            r70 = r35.jsx;
            r35 = r9[4];
            r68 = r35.default;
            r35 = {style: null, children: null};
            r35.style = r67;
            r35.children = r36;
            r35 = Reflect.apply(r70, r3, [r68, r35]);
            r0 = 127;
            r10[r0] = r67;
            r0 = 128;
            r10[r0] = r36;
            r0 = 129;
            r10[r0] = r35;
            r40 = r35;
          case 3745:
            r35 = r10[130];
            if (!(r35 === r64)) { block = 3783; continue; }
            r35 = r10[131];
            if (!(r35 === r48)) { block = 3783; continue; }
            r35 = r10[132];
            if (!(r35 === r42)) { block = 3783; continue; }
            r35 = r10[133];
            if (!(r35 === r40)) { block = 3783; continue; }
            r36 = r10[134];
            block = 3868; continue;
          case 3783:
            r35 = r9[5];
            r68 = r35.jsx;
            r67 = r8.TouchableOpacity;
            r35 = {style: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r35.style = r64;
            r35.onPress = r48;
            r35.accessibilityLabel = r42;
            r35.children = r40;
            r35 = Reflect.apply(r68, r3, [r67, r35]);
            r0 = 130;
            r10[r0] = r64;
            r0 = 131;
            r10[r0] = r48;
            r0 = 132;
            r10[r0] = r42;
            r0 = 133;
            r10[r0] = r40;
            r0 = 134;
            r10[r0] = r35;
            r36 = r35;
          case 3868:
            r40 = r10[135];
            r42 = H.globalValue("Symbol");
            r35 = r42.for;
            r35 = Reflect.apply(r35, r42, [r45]);
            if (r40 === r35) { block = 3902; continue; }
            r70 = r10[135];
            r68 = r10[136];
            block = 3937; continue;
          case 3902:
            r35 = make29182(r28);
            r40 = {top: 8, bottom: 8, left: 8, right: 8};
            r0 = 135;
            r10[r0] = r35;
            r0 = 136;
            r10[r0] = r40;
            r68 = r40;
            r70 = r35;
          case 3937:
            r35 = r10[137];
            if (!(r35 === r18)) { block = 3951; continue; }
            r48 = r10[138];
            block = 3978; continue;
          case 3951:
            r35 = {expanded: null};
            r35.expanded = r18;
            r0 = 137;
            r10[r0] = r18;
            r0 = 138;
            r10[r0] = r35;
            r48 = r35;
          case 3978:
            r35 = r10[139];
            if (!(r35 === r16)) { block = 3992; continue; }
            r45 = r10[140];
            block = 4018; continue;
          case 3992:
            r35 = "drawer.device.net.diag";
            r35 = Reflect.apply(r16, r3, [r35]);
            r0 = 139;
            r10[r0] = r16;
            r0 = 140;
            r10[r0] = r35;
            r45 = r35;
          case 4018:
            r2 = 0;
            if (!r18) { block = 4026; continue; }
            r2 = 90;
          case 4026:
            r40 = r10[141];
            r35 = r19.textMuted;
            if (!(r40 === r35)) { block = 4045; continue; }
            r40 = r10[142];
            block = 4116; continue;
          case 4045:
            r35 = r9[5];
            r64 = r35.jsx;
            r35 = r66[19];
            r35 = Reflect.apply(r69, r3, [r35]);
            r42 = r35.IconChevronRightOutline14;
            r35 = {size: 14, color: null};
            r67 = r19.textMuted;
            r35.color = r67;
            r35 = Reflect.apply(r64, r3, [r42, r35]);
            r42 = r19.textMuted;
            r0 = 141;
            r10[r0] = r42;
            r0 = 142;
            r10[r0] = r35;
            r40 = r35;
          case 4116:
            r35 = r10[143];
            if (!(r35 === r2)) { block = 4138; continue; }
            r35 = r10[144];
            if (!(r35 === r40)) { block = 4138; continue; }
            r42 = r10[145];
            block = 4224; continue;
          case 4138:
            r35 = r9[5];
            r67 = r35.jsx;
            r35 = r66[20];
            r35 = Reflect.apply(r69, r3, [r35]);
            r64 = r35.SpringRotate;
            r35 = {degrees: null, style: null, children: null};
            r35.degrees = r2;
            r71 = r9[19];
            r71 = r71.chevron;
            r35.style = r71;
            r35.children = r40;
            r35 = Reflect.apply(r67, r3, [r64, r35]);
            r0 = 143;
            r10[r0] = r2;
            r0 = 144;
            r10[r0] = r40;
            r0 = 145;
            r10[r0] = r35;
            r42 = r35;
          case 4224:
            r35 = r10[146];
            if (!(r35 === r48)) { block = 4254; continue; }
            r35 = r10[147];
            if (!(r35 === r45)) { block = 4254; continue; }
            r35 = r10[148];
            if (!(r35 === r42)) { block = 4254; continue; }
            r35 = r10[149];
            block = 4350; continue;
          case 4254:
            r40 = r9[5];
            r67 = r40.jsx;
            r64 = r8.TouchableOpacity;
            r40 = {style: null, onPress: null, hitSlop: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
            r71 = r9[19];
            r71 = r71.chevronButton;
            r40.style = r71;
            r40.onPress = r70;
            r40.hitSlop = r68;
            r40.accessibilityState = r48;
            r40.accessibilityLabel = r45;
            r40.children = r42;
            r40 = Reflect.apply(r67, r3, [r64, r40]);
            r0 = 146;
            r10[r0] = r48;
            r0 = 147;
            r10[r0] = r45;
            r0 = 148;
            r10[r0] = r42;
            r0 = 149;
            r10[r0] = r40;
            r35 = r40;
          case 4350:
            r40 = r10[150];
            if (!(r40 === r37)) { block = 4380; continue; }
            r40 = r10[151];
            if (!(r40 === r36)) { block = 4380; continue; }
            r40 = r10[152];
            if (!(r40 === r35)) { block = 4380; continue; }
            r48 = r10[153];
            block = 4471; continue;
          case 4380:
            r40 = r9[5];
            r42 = r40.jsxs;
            r40 = r8.View;
            r8 = {style: null, children: null};
            r45 = r9[19];
            r45 = r45.head;
            r8.style = r45;
            r45 = [];
            r45[0] = r37;
            r45[1] = r36;
            r45[2] = r35;
            r8.children = r45;
            r8 = Reflect.apply(r42, r3, [r40, r8]);
            r0 = 150;
            r10[r0] = r37;
            r0 = 151;
            r10[r0] = r36;
            r0 = 152;
            r10[r0] = r35;
            r0 = 153;
            r10[r0] = r8;
            r48 = r8;
          case 4471:
            r8 = r66[20];
            r8 = Reflect.apply(r69, r3, [r8]);
            r8 = r8.SpringFold;
            r68 = r9[19];
            r35 = r68.body;
            r37 = r10[154];
            r36 = r19.textMuted;
            if (!(r37 === r36)) { block = 4514; continue; }
            r42 = r10[155];
            block = 4569; continue;
          case 4514:
            r37 = r68.note;
            r36 = [];
            r36[0] = r37;
            r37 = {color: null};
            r40 = r19.textMuted;
            r37.color = r40;
            r36[1] = r37;
            r37 = r19.textMuted;
            r0 = 154;
            r10[r0] = r37;
            r0 = 155;
            r10[r0] = r36;
            r42 = r36;
          case 4569:
            r36 = r10[156];
            if (!(r36 === r60)) { block = 4591; continue; }
            r36 = r10[157];
            if (!(r36 === r16)) { block = 4591; continue; }
            r40 = r10[158];
            block = 4670; continue;
          case 4591:
            if (r60) { block = 4605; continue; }
            r36 = "devices.network.checking";
            r36 = Reflect.apply(r16, r3, [r36]);
            block = 4646; continue;
          case 4605:
            r45 = {time: null};
            r37 = r66[21];
            r37 = Reflect.apply(r69, r3, [r37]);
            r37 = r37.formatMessageClock;
            r37 = Reflect.apply(r37, r3, [r60, r16]);
            r45.time = r37;
            r37 = "netdiag.checkedAt";
            r36 = Reflect.apply(r16, r3, [r37, r45]);
          case 4646:
            r0 = 156;
            r10[r0] = r60;
            r0 = 157;
            r10[r0] = r16;
            r0 = 158;
            r10[r0] = r36;
            r40 = r36;
          case 4670:
            r36 = r10[159];
            if (!(r36 === r42)) { block = 4692; continue; }
            r36 = r10[160];
            if (!(r36 === r40)) { block = 4692; continue; }
            r36 = r10[161];
            block = 4754; continue;
          case 4692:
            r37 = r9[5];
            r64 = r37.jsx;
            r37 = r9[4];
            r45 = r37.default;
            r37 = {style: null, children: null};
            r37.style = r42;
            r37.children = r40;
            r37 = Reflect.apply(r64, r3, [r45, r37]);
            r0 = 159;
            r10[r0] = r42;
            r0 = 160;
            r10[r0] = r40;
            r0 = 161;
            r10[r0] = r37;
            r36 = r37;
          case 4754:
            r40 = r10[162];
            r37 = r19.danger;
            if (!(r40 === r37)) { block = 4798; continue; }
            r40 = r10[163];
            r37 = r19.text;
            if (!(r40 === r37)) { block = 4798; continue; }
            r37 = r10[164];
            if (!(r37 === r44)) { block = 4798; continue; }
            r37 = r10[165];
            block = 4938; continue;
          case 4798:
            r40 = null;
            if (!r44) { block = 4896; continue; }
            r42 = r9[5];
            r64 = r42.jsx;
            r42 = r9[4];
            r45 = r42.default;
            r42 = r68.verdict;
            r67 = [];
            r67[0] = r42;
            r42 = r44.bad;
            if (r42) { block = 4851; continue; }
            r71 = r19.text;
            block = 4857; continue;
          case 4851:
            r71 = r19.danger;
          case 4857:
            r42 = {style: null, children: null};
            r70 = {color: null};
            r70.color = r71;
            r67[1] = r70;
            r42.style = r67;
            r67 = r44.text;
            r42.children = r67;
            r40 = Reflect.apply(r64, r3, [r45, r42]);
          case 4896:
            r42 = r19.danger;
            r0 = 162;
            r10[r0] = r42;
            r42 = r19.text;
            r0 = 163;
            r10[r0] = r42;
            r0 = 164;
            r10[r0] = r44;
            r0 = 165;
            r10[r0] = r40;
            r37 = r40;
          case 4938:
            r40 = r10[166];
            if (!(r40 === r16)) { block = 4952; continue; }
            r45 = r10[167];
            block = 4978; continue;
          case 4952:
            r40 = "devices.network.deviceRow";
            r40 = Reflect.apply(r16, r3, [r40]);
            r0 = 166;
            r10[r0] = r16;
            r0 = 167;
            r10[r0] = r40;
            r45 = r40;
          case 4978:
            r40 = r10[168];
            if (!(r40 === r56)) { block = 5016; continue; }
            r40 = r10[169];
            if (!(r40 === r55)) { block = 5016; continue; }
            r40 = r10[170];
            if (!(r40 === r17)) { block = 5016; continue; }
            r40 = r10[171];
            if (!(r40 === r16)) { block = 5016; continue; }
            r42 = r10[172];
            block = 5106; continue;
          case 5016:
            if (r56 === r5) { block = 5052; continue; }
            if (r55) { block = 5041; continue; }
            r40 = "devices.network.unreachable";
            if (!r56) { block = 5034; continue; }
            r40 = "devices.network.reachable";
          case 5034:
            r40 = Reflect.apply(r16, r3, [r40]);
            block = 5050; continue;
          case 5041:
            r64 = "devices.status.unpaired";
            r40 = Reflect.apply(r16, r3, [r64]);
          case 5050:
            block = 5068; continue;
          case 5052:
            r64 = "netdiag.readFailed";
            if (!r17) { block = 5063; continue; }
            r64 = "devices.network.checking";
          case 5063:
            r40 = Reflect.apply(r16, r3, [r64]);
          case 5068:
            r0 = 168;
            r10[r0] = r56;
            r0 = 169;
            r10[r0] = r55;
            r0 = 170;
            r10[r0] = r17;
            r0 = 171;
            r10[r0] = r16;
            r0 = 172;
            r10[r0] = r40;
            r42 = r40;
          case 5106:
            r40 = r10[173];
            if (!(r40 === r56)) { block = 5144; continue; }
            r40 = r10[174];
            if (!(r40 === r55)) { block = 5144; continue; }
            r40 = r10[175];
            if (!(r40 === r53)) { block = 5144; continue; }
            r40 = r10[176];
            if (!(r40 === r16)) { block = 5144; continue; }
            r40 = r10[177];
            block = 5256; continue;
          case 5144:
            if (r55) { block = 5162; continue; }
            if (!(r56 === r7)) { block = 5160; continue; }
            r64 = "netdiag.deviceHint";
            r39 = Reflect.apply(r16, r3, [r64]);
          case 5160:
            block = 5171; continue;
          case 5162:
            r64 = "svc.net.unpairedNext";
            r39 = Reflect.apply(r16, r3, [r64]);
          case 5171:
            r64 = [];
            r64[0] = r39;
            r64[1] = r53;
            r39 = r64.filter;
            r38 = H.globalValue("Boolean");
            r64 = Reflect.apply(r39, r64, [r38]);
            r39 = r64.join;
            r38 = "\n";
            r38 = Reflect.apply(r39, r64, [r38]);
            if (r38) { block = 5218; continue; }
            r38 = void 0;
          case 5218:
            r0 = 173;
            r10[r0] = r56;
            r0 = 174;
            r10[r0] = r55;
            r0 = 175;
            r10[r0] = r53;
            r0 = 176;
            r10[r0] = r16;
            r0 = 177;
            r10[r0] = r38;
            r40 = r38;
          case 5256:
            r7 = r56 === r7;
            r38 = r10[178];
            if (!(r38 === r45)) { block = 5298; continue; }
            r38 = r10[179];
            if (!(r38 === r42)) { block = 5298; continue; }
            r38 = r10[180];
            if (!(r38 === r40)) { block = 5298; continue; }
            r38 = r10[181];
            if (!(r38 === r7)) { block = 5298; continue; }
            r38 = r10[182];
            block = 5391; continue;
          case 5298:
            r39 = r9[5];
            r67 = r39.jsx;
            r64 = r9[8];
            r39 = {row: null};
            r70 = {id: "device", label: null, value: null, note: null, bad: null};
            r70.label = r45;
            r70.value = r42;
            r70.note = r40;
            r70.bad = r7;
            r39.row = r70;
            r39 = Reflect.apply(r67, r3, [r64, r39]);
            r0 = 178;
            r10[r0] = r45;
            r0 = 179;
            r10[r0] = r42;
            r0 = 180;
            r10[r0] = r40;
            r0 = 181;
            r10[r0] = r7;
            r0 = 182;
            r10[r0] = r39;
            r38 = r39;
          case 5391:
            r40 = r41.map;
            r39 = r9[12];
            r39 = Reflect.apply(r40, r41, [r39]);
            r41 = r10[183];
            r40 = r19.textMuted;
            if (!(r41 === r40)) { block = 5443; continue; }
            r40 = r10[184];
            if (!(r40 === r54)) { block = 5443; continue; }
            r40 = r10[185];
            if (!(r40 === r16)) { block = 5443; continue; }
            r40 = r10[186];
            block = 5632; continue;
          case 5443:
            r7 = r54 == r5;
            r42 = void 0;
            if (r7) { block = 5464; continue; }
            r41 = r54.mirror;
            r42 = r41.pushedAt;
          case 5464:
            r41 = null;
            if (!r42) { block = 5596; continue; }
            r42 = r9[5];
            r64 = r42.jsx;
            r42 = r9[4];
            r45 = r42.default;
            r42 = {style: null, children: null};
            r70 = r68.note;
            r67 = [];
            r67[0] = r70;
            r70 = {color: null};
            r71 = r19.textMuted;
            r70.color = r71;
            r67[1] = r70;
            r42.style = r67;
            r67 = {time: null};
            r66 = r66[21];
            r66 = Reflect.apply(r69, r3, [r66]);
            r69 = r66.formatMessageClock;
            r66 = r54.mirror;
            r66 = r66.pushedAt;
            r66 = Reflect.apply(r69, r3, [r66, r16]);
            r67.time = r66;
            r66 = "netdiag.lastPush";
            r66 = Reflect.apply(r16, r3, [r66, r67]);
            r42.children = r66;
            r41 = Reflect.apply(r64, r3, [r45, r42]);
          case 5596:
            r42 = r19.textMuted;
            r0 = 183;
            r10[r0] = r42;
            r0 = 184;
            r10[r0] = r54;
            r0 = 185;
            r10[r0] = r16;
            r0 = 186;
            r10[r0] = r41;
            r40 = r41;
          case 5632:
            r42 = r10[187];
            r41 = r19.textMuted;
            if (!(r42 === r41)) { block = 5678; continue; }
            r41 = r10[188];
            if (!(r41 === r50)) { block = 5678; continue; }
            r41 = r10[189];
            if (!(r41 === r16)) { block = 5678; continue; }
            r41 = r10[190];
            if (!(r41 === r44)) { block = 5678; continue; }
            r41 = r10[191];
            block = 5830; continue;
          case 5678:
            r45 = "ready";
            r42 = null;
            if (r50 === r45) { block = 5787; continue; }
            r42 = null;
            if (r44) { block = 5787; continue; }
            r45 = r9[5];
            r66 = r45.jsx;
            r45 = r9[4];
            r64 = r45.default;
            r45 = {style: null, children: null};
            r69 = r68.note;
            r67 = [];
            r67[0] = r69;
            r69 = {color: null};
            r70 = r19.textMuted;
            r69.color = r70;
            r67[1] = r69;
            r45.style = r67;
            if (r4) { block = 5768; continue; }
            r67 = "netdiag.offlineHint";
            r67 = Reflect.apply(r16, r3, [r67]);
            block = 5777; continue;
          case 5768:
            r69 = "drawer.device.net.diag.loading";
            r67 = Reflect.apply(r16, r3, [r69]);
          case 5777:
            r45.children = r67;
            r42 = Reflect.apply(r66, r3, [r64, r45]);
          case 5787:
            r45 = r19.textMuted;
            r0 = 187;
            r10[r0] = r45;
            r0 = 188;
            r10[r0] = r50;
            r0 = 189;
            r10[r0] = r16;
            r0 = 190;
            r10[r0] = r44;
            r0 = 191;
            r10[r0] = r42;
            r41 = r42;
          case 5830:
            r44 = r10[192];
            r42 = r19.textMuted;
            if (!(r44 === r42)) { block = 5865; continue; }
            r42 = r10[193];
            if (!(r42 === r54)) { block = 5865; continue; }
            r42 = r10[194];
            if (!(r42 === r16)) { block = 5865; continue; }
            r42 = r10[195];
            block = 5960; continue;
          case 5865:
            r44 = null;
            if (!r54) { block = 5924; continue; }
            r45 = r54.faults;
            r76 = r45.faults;
            r66 = [];
            r77 = r66;
            r75 = 0;
            r0 = H.append(r77, r76, r75);
            r64 = r66.sort;
            r45 = r9[11];
            r66 = Reflect.apply(r64, r66, [r45]);
            r64 = r66.map;
            r45 = make29183(r28);
            r44 = Reflect.apply(r64, r66, [r45]);
          case 5924:
            r45 = r19.textMuted;
            r0 = 192;
            r10[r0] = r45;
            r0 = 193;
            r10[r0] = r54;
            r0 = 194;
            r10[r0] = r16;
            r0 = 195;
            r10[r0] = r44;
            r42 = r44;
          case 5960:
            r43 = r43.length;
            if (r43 > r1) { block = 5983; continue; }
            r43 = r63.length;
            r4 = r43 > r1;
            r43 = null;
            if (!r4) { block = 6072; continue; }
          case 5983:
            r44 = r9[5];
            r64 = r44.jsx;
            r44 = r9[4];
            r45 = r44.default;
            r44 = {style: null, children: null};
            r67 = r68.title;
            r66 = [];
            r66[0] = r67;
            r67 = r68.section;
            r66[1] = r67;
            r67 = {color: null};
            r69 = r19.textSecondary;
            r67.color = r69;
            r66[2] = r67;
            r44.style = r66;
            r66 = "netdiag.routes";
            r66 = Reflect.apply(r16, r3, [r66]);
            r44.children = r66;
            r43 = Reflect.apply(r64, r3, [r45, r44]);
          case 6072:
            r44 = r10[196];
            if (!(r44 === r46)) { block = 6107; continue; }
            r45 = r10[197];
            r44 = r19.textMuted;
            if (!(r45 === r44)) { block = 6107; continue; }
            r44 = r10[198];
            if (!(r44 === r16)) { block = 6107; continue; }
            r44 = r10[199];
            block = 6228; continue;
          case 6107:
            r45 = null;
            if (!r46) { block = 6192; continue; }
            r64 = r9[5];
            r67 = r64.jsx;
            r64 = r9[4];
            r66 = r64.default;
            r64 = {style: null, children: null};
            r69 = r68.note;
            r68 = [];
            r68[0] = r69;
            r69 = {color: null};
            r70 = r19.textMuted;
            r69.color = r70;
            r68[1] = r69;
            r64.style = r68;
            r68 = "netdiag.noAnswerRouteNote";
            r68 = Reflect.apply(r16, r3, [r68]);
            r64.children = r68;
            r45 = Reflect.apply(r67, r3, [r66, r64]);
          case 6192:
            r1 = 196;
            r10[r1] = r46;
            r46 = r19.textMuted;
            r1 = 197;
            r10[r1] = r46;
            r1 = 198;
            r10[r1] = r16;
            r1 = 199;
            r10[r1] = r45;
            r44 = r45;
          case 6228:
            r45 = r10[200];
            if (!(r45 === r62)) { block = 6266; continue; }
            r45 = r10[201];
            if (!(r45 === r51)) { block = 6266; continue; }
            r45 = r10[202];
            if (!(r45 === r17)) { block = 6266; continue; }
            r45 = r10[203];
            if (!(r45 === r16)) { block = 6266; continue; }
            r45 = r10[204];
            block = 6319; continue;
          case 6266:
            r64 = r65.map;
            r46 = make29184(r28);
            r46 = Reflect.apply(r64, r65, [r46]);
            r1 = 200;
            r10[r1] = r62;
            r1 = 201;
            r10[r1] = r51;
            r1 = 202;
            r10[r1] = r17;
            r1 = 203;
            r10[r1] = r16;
            r1 = 204;
            r10[r1] = r46;
            r45 = r46;
          case 6319:
            r62 = r63.map;
            r46 = r9[10];
            r46 = Reflect.apply(r62, r63, [r46]);
            r62 = r61.session;
            r62 = r62.customRoutes;
            r1 = 40;
            r10[r1] = r62;
            r61 = r61.session;
            r61 = r61.hostCloudflare;
            r1 = 41;
            r10[r1] = r61;
            r1 = 42;
            r10[r1] = r60;
            r60 = r19.border;
            r1 = 43;
            r10[r1] = r60;
            r60 = r19.danger;
            r1 = 44;
            r10[r1] = r60;
            r60 = r19.menuBorder;
            r1 = 45;
            r10[r1] = r60;
            r60 = r19.text;
            r1 = 46;
            r10[r1] = r60;
            r60 = r19.textMuted;
            r1 = 47;
            r10[r1] = r60;
            r60 = r19.textSecondary;
            r1 = 48;
            r10[r1] = r60;
            r1 = 49;
            r10[r1] = r59;
            r1 = 50;
            r10[r1] = r58;
            r1 = 51;
            r10[r1] = r57;
            r1 = 52;
            r10[r1] = r56;
            r1 = 53;
            r10[r1] = r55;
            r1 = 54;
            r10[r1] = r54;
            r1 = 55;
            r10[r1] = r53;
            r1 = 56;
            r10[r1] = r52;
            r1 = 57;
            r10[r1] = r18;
            r1 = 58;
            r10[r1] = r51;
            r1 = 59;
            r10[r1] = r17;
            r1 = 60;
            r10[r1] = r50;
            r1 = 61;
            r10[r1] = r49;
            r1 = 62;
            r10[r1] = r16;
            r1 = 63;
            r10[r1] = r8;
            r1 = 64;
            r10[r1] = r11;
            r1 = 65;
            r10[r1] = r18;
            r1 = 66;
            r10[r1] = r35;
            r1 = 67;
            r10[r1] = r36;
            r1 = 68;
            r10[r1] = r37;
            r1 = 69;
            r10[r1] = r38;
            r1 = 70;
            r10[r1] = r39;
            r1 = 71;
            r10[r1] = r40;
            r1 = 72;
            r10[r1] = r41;
            r1 = 73;
            r10[r1] = r42;
            r1 = 74;
            r10[r1] = r43;
            r1 = 75;
            r10[r1] = r44;
            r1 = 76;
            r10[r1] = r45;
            r1 = 77;
            r10[r1] = r46;
            r1 = 78;
            r10[r1] = r47;
            r1 = 79;
            r10[r1] = r48;
            r21 = r45;
            r13 = r48;
            r14 = r47;
            r20 = r46;
            r22 = r44;
            r23 = r43;
            r24 = r42;
            r25 = r41;
            r26 = r40;
            r27 = r39;
            r29 = r38;
            r30 = r37;
            r31 = r36;
            r32 = r35;
            r33 = r18;
            r15 = r11;
            r34 = r8;
          case 6718:
            r11 = r10[205];
            r8 = r19.danger;
            if (!(r11 === r8)) { block = 6757; continue; }
            r8 = r10[206];
            if (!(r8 === r12)) { block = 6757; continue; }
            r8 = r10[207];
            if (!(r8 === r16)) { block = 6757; continue; }
            r11 = r10[208];
            block = 6884; continue;
          case 6757:
            r8 = null;
            if (!r12) { block = 6847; continue; }
            r35 = r9[5];
            r37 = r35.jsx;
            r35 = r9[4];
            r36 = r35.default;
            r35 = {style: null, children: null};
            r38 = r9[19];
            r39 = r38.note;
            r38 = [];
            r38[0] = r39;
            r39 = {color: null};
            r40 = r19.danger;
            r39.color = r40;
            r38[1] = r39;
            r35.style = r38;
            r38 = "netdiag.readFailed";
            r38 = Reflect.apply(r16, r3, [r38]);
            r35.children = r38;
            r8 = Reflect.apply(r37, r3, [r36, r35]);
          case 6847:
            r35 = r19.danger;
            r1 = 205;
            r10[r1] = r35;
            r1 = 206;
            r10[r1] = r12;
            r1 = 207;
            r10[r1] = r16;
            r1 = 208;
            r10[r1] = r8;
            r11 = r8;
          case 6884:
            r8 = r10[209];
            if (!(r8 === r34)) { block = 7016; continue; }
            r8 = r10[210];
            if (!(r8 === r33)) { block = 7016; continue; }
            r8 = r10[211];
            if (!(r8 === r32)) { block = 7016; continue; }
            r8 = r10[212];
            if (!(r8 === r31)) { block = 7016; continue; }
            r8 = r10[213];
            if (!(r8 === r30)) { block = 7016; continue; }
            r8 = r10[214];
            if (!(r8 === r29)) { block = 7016; continue; }
            r8 = r10[215];
            if (!(r8 === r27)) { block = 7016; continue; }
            r8 = r10[216];
            if (!(r8 === r26)) { block = 7016; continue; }
            r8 = r10[217];
            if (!(r8 === r25)) { block = 7016; continue; }
            r8 = r10[218];
            if (!(r8 === r24)) { block = 7016; continue; }
            r8 = r10[219];
            if (!(r8 === r23)) { block = 7016; continue; }
            r8 = r10[220];
            if (!(r8 === r22)) { block = 7016; continue; }
            r8 = r10[221];
            if (!(r8 === r21)) { block = 7016; continue; }
            r8 = r10[222];
            if (!(r8 === r20)) { block = 7016; continue; }
            r8 = r10[223];
            if (!(r8 === r11)) { block = 7016; continue; }
            r12 = r10[224];
            block = 7220; continue;
          case 7016:
            r8 = r9[5];
            r35 = r8.jsxs;
            r8 = {open: null, style: null, children: null};
            r8.open = r33;
            r8.style = r32;
            r36 = [];
            r36[0] = r31;
            r36[1] = r30;
            r36[2] = r29;
            r36[3] = r27;
            r36[4] = r26;
            r36[5] = r25;
            r36[6] = r24;
            r36[7] = r23;
            r36[8] = r22;
            r36[9] = r21;
            r36[10] = r20;
            r36[11] = r11;
            r8.children = r36;
            r8 = Reflect.apply(r35, r3, [r34, r8]);
            r1 = 209;
            r10[r1] = r34;
            r1 = 210;
            r10[r1] = r33;
            r1 = 211;
            r10[r1] = r32;
            r1 = 212;
            r10[r1] = r31;
            r1 = 213;
            r10[r1] = r30;
            r1 = 214;
            r10[r1] = r29;
            r1 = 215;
            r10[r1] = r27;
            r1 = 216;
            r10[r1] = r26;
            r1 = 217;
            r10[r1] = r25;
            r1 = 218;
            r10[r1] = r24;
            r1 = 219;
            r10[r1] = r23;
            r1 = 220;
            r10[r1] = r22;
            r1 = 221;
            r10[r1] = r21;
            r1 = 222;
            r10[r1] = r20;
            r1 = 223;
            r10[r1] = r11;
            r1 = 224;
            r10[r1] = r8;
            r12 = r8;
          case 7220:
            r11 = r10[225];
            r8 = r19.border;
            if (!(r11 === r8)) { block = 7306; continue; }
            r11 = r10[226];
            r8 = r19.menuBorder;
            if (!(r11 === r8)) { block = 7306; continue; }
            r11 = r10[227];
            r8 = r19.textMuted;
            if (!(r11 === r8)) { block = 7306; continue; }
            r11 = r10[228];
            r8 = r19.textSecondary;
            if (!(r11 === r8)) { block = 7306; continue; }
            r8 = r10[229];
            if (!(r8 === r18)) { block = 7306; continue; }
            r8 = r10[230];
            if (!(r8 === r17)) { block = 7306; continue; }
            r8 = r10[231];
            if (!(r8 === r16)) { block = 7306; continue; }
            r11 = r10[232];
            block = 7676; continue;
          case 7306:
            r8 = null;
            if (!r18) { block = 7596; continue; }
            r27 = r9[5];
            r22 = r27.jsx;
            r23 = r9[3];
            r21 = r23.View;
            r20 = {style: null, children: null};
            r26 = r9[19];
            r25 = r26.actions;
            r24 = [];
            r24[0] = r25;
            r25 = {borderTopColor: null};
            r29 = r19.border;
            r25.borderTopColor = r29;
            r24[1] = r25;
            r20.style = r24;
            r25 = r27.jsx;
            r24 = r23.TouchableOpacity;
            r23 = {style: null, onPress: null, disabled: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, children: null};
            r30 = r26.action;
            r29 = [];
            r29[0] = r30;
            r30 = r26.pill;
            r29[1] = r30;
            r30 = {backgroundColor: null};
            r31 = r19.menuBorder;
            r30.backgroundColor = r31;
            r29[2] = r30;
            r23.style = r29;
            r28 = make29185(r28);
            r23.onPress = r28;
            r23.disabled = r17;
            r29 = "netdiag.retry";
            r28 = Reflect.apply(r16, r3, [r29]);
            r23.accessibilityLabel = r28;
            r28 = {disabled: null};
            r28.disabled = r17;
            r23.accessibilityState = r28;
            r28 = r27.jsx;
            r27 = r9[4];
            r27 = r27.default;
            r26 = r26.actionText;
            r30 = [];
            r30[0] = r26;
            if (r17) { block = 7525; continue; }
            r32 = r19.textSecondary;
            block = 7530; continue;
          case 7525:
            r32 = r19.textMuted;
          case 7530:
            r26 = {style: null, children: null};
            r31 = {color: null};
            r31.color = r32;
            r30[1] = r31;
            r26.style = r30;
            if (!r17) { block = 7561; continue; }
            r29 = "devices.network.checking";
          case 7561:
            r29 = Reflect.apply(r16, r3, [r29]);
            r26.children = r29;
            r26 = Reflect.apply(r28, r3, [r27, r26]);
            r23.children = r26;
            r23 = Reflect.apply(r25, r3, [r24, r23]);
            r20.children = r23;
            r8 = Reflect.apply(r22, r3, [r21, r20]);
          case 7596:
            r20 = r19.border;
            r1 = 225;
            r10[r1] = r20;
            r20 = r19.menuBorder;
            r1 = 226;
            r10[r1] = r20;
            r20 = r19.textMuted;
            r1 = 227;
            r10[r1] = r20;
            r19 = r19.textSecondary;
            r1 = 228;
            r10[r1] = r19;
            r1 = 229;
            r10[r1] = r18;
            r1 = 230;
            r10[r1] = r17;
            r1 = 231;
            r10[r1] = r16;
            r1 = 232;
            r10[r1] = r8;
            r11 = r8;
          case 7676:
            r8 = r10[233];
            if (!(r8 === r15)) { block = 7722; continue; }
            r8 = r10[234];
            if (!(r8 === r14)) { block = 7722; continue; }
            r8 = r10[235];
            if (!(r8 === r13)) { block = 7722; continue; }
            r8 = r10[236];
            if (!(r8 === r12)) { block = 7722; continue; }
            r8 = r10[237];
            if (!(r8 === r11)) { block = 7722; continue; }
            r8 = r10[238];
            block = 7812; continue;
          case 7722:
            r9 = r9[5];
            r16 = r9.jsxs;
            r9 = {style: null, children: null};
            r9.style = r14;
            r17 = [];
            r17[0] = r13;
            r17[1] = r12;
            r17[2] = r11;
            r9.children = r17;
            r9 = Reflect.apply(r16, r3, [r15, r9]);
            r1 = 233;
            r10[r1] = r15;
            r1 = 234;
            r10[r1] = r14;
            r1 = 235;
            r10[r1] = r13;
            r1 = 236;
            r10[r1] = r12;
            r1 = 237;
            r10[r1] = r11;
            r1 = 238;
            r10[r1] = r9;
            r8 = r9;
          case 7812:
            return r8;
        }
      }
    }, env);
  }

  // F18387 · _temp0
  function make18387(env) {
    return H.capture(function _temp0(arg1) {
      return arg1 + 1;
    }, env);
  }

  // F18388 · _temp9
  function make18388(env) {
    return H.capture(function _temp9(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[8];
      const value3 = {row: null};
      value3.row = arg1;
      const get_id = arg1.id;
      return get_jsx(value2, value3, get_id);
    }, env);
  }

  // F18389 · _temp8
  function make18389(env) {
    return H.capture(function _temp8(arg1, arg2) {
      const get_at = arg2.at;
      const get_at2 = arg1.at;
      return get_at - get_at2;
    }, env);
  }

  // F18390 · _temp7
  function make18390(env) {
    return H.capture(function _temp7(arg1) {
      const value = env[5];
      const get_jsx = value.jsx;
      const value2 = env[8];
      const value3 = {row: null};
      value3.row = arg1;
      const get_id = arg1.id;
      return get_jsx(value2, value3, get_id);
    }, env);
  }

  // F18391 · _temp6
  function make18391(env) {
    return H.capture(function _temp6(arg1) {
      return !arg1;
    }, env);
  }

  // F18392 · _temp5
  function make18392(env) {
    return H.capture(function _temp5(arg1) {
      return !arg1;
    }, env);
  }

  // F18393 · _temp4
  function make18393(env) {
    return H.capture(function _temp4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r4 = r2.id;
      r3 = "cloudflare";
      r0 = r4 !== r3;
      if (r0) {
        r4 = r2.id;
        r3 = "lineStateUnknown";
        r0 = r4 !== r3;
      }
      if (r0) {
        r4 = r2.id;
        r3 = r4.startsWith;
        r2 = "custom:";
        r2 = Reflect.apply(r3, r4, [r2]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F18394 · _temp3
  function make18394(env) {
    return H.capture(function _temp3(arg1) {
      const get_state = arg1.state;
      return get_state === "reachable";
    }, env);
  }

  // F18395 · _temp2
  function make18395(env) {
    return H.capture(function _temp2(arg1) {
      const get_route = arg1.route;
      return get_route === "custom";
    }, env);
  }

  // F18396 · _temp
  function make18396(env) {
    return H.capture(function _temp(arg1) {
      return arg1.route;
    }, env);
  }

  // F18397
  function make18397(env) {
    return H.capture(function fn18397(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = "cloudflare";
      r0 = r3 !== r2;
      if (r0) {
        r2 = "custom";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F29171 · t3
  function make29171(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[0];
      if (!(r3)) {
        r2 = r2[11];
        r1 = false;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29172 · t5
  function make29172(env) {
    return H.capture(function t5() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[0];
      if (r3) {
        r3 = r2[7];
        if (r3) {
          r2 = r2[11];
          r1 = true;
          r0 = void 0;
          r2 = Reflect.apply(r2, r0, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29173 · t7
  function make29173(env) {
    return H.capture(function t7() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r3 = r5[0];
            if (!r3) { block = 17; continue; }
            r3 = r5[10];
            if (r3) { block = 21; continue; }
          case 17:
            r0 = void 0;
            return r0;
          case 21:
            r3 = H.scope(env);
            r2 = true;
            r3[0] = r2;
            r4 = r5[27];
            r6 = r4.current;
            if (!r6) { block = 110; continue; }
            r6 = r5[14];
            r1 = null;
            r0 = void 0;
            r6 = Reflect.apply(r6, r0, [r1]);
            r7 = r5[17];
            r6 = [];
            r6 = Reflect.apply(r7, r0, [r6]);
            r6 = r5[19];
            r6 = Reflect.apply(r6, r0, [r1]);
            r6 = r5[20];
            r1 = false;
            r6 = Reflect.apply(r6, r0, [r1]);
            r6 = r5[22];
            r6 = Reflect.apply(r6, r0, [r1]);
            r7 = r5[21];
            r6 = "";
            r6 = Reflect.apply(r7, r0, [r6]);
          case 110:
            r0 = false;
            r4.current = r0;
            r6 = r5[15];
            r4 = "loading";
            r0 = void 0;
            r4 = Reflect.apply(r6, r0, [r4]);
            r4 = r5[24];
            r4 = Reflect.apply(r4, r0, [r2]);
            r7 = r5[26];
            r4 = globalThis;
            r8 = H.globalValue("Date");
            r6 = r8.now;
            r6 = Reflect.apply(r6, r8, []);
            r6 = Reflect.apply(r7, r0, [r6]);
            r9 = r5[4];
            r6 = r9.relayDiagnostics;
            r8 = Reflect.apply(r6, r9, []);
            r7 = r8.then;
            r6 = make35147(r3);
            r8 = Reflect.apply(r7, r8, [r6]);
            r7 = r8.catch;
            r6 = make35148(r3);
            r8 = Reflect.apply(r7, r8, [r6]);
            r6 = env.p;
            r7 = r6[0];
            r6 = r6[1];
            r6 = r6[10];
            r6 = Reflect.apply(r7, r0, [r6]);
            r7 = r6.testDeviceRoutes;
            r6 = r5[8];
            r5 = {onRoute: null, onDevice: null, onHint: null};
            r10 = make35149(r3);
            r5.onRoute = r10;
            r10 = make35150(r3);
            r5.onDevice = r10;
            r10 = make35151(r3);
            r5.onHint = r10;
            r7 = Reflect.apply(r7, r0, [r9, r6, r5]);
            r6 = r7.catch;
            r5 = make35152(r3);
            r7 = Reflect.apply(r6, r7, [r5]);
            r6 = H.globalValue("Promise");
            r5 = r6.all;
            r4 = [];
            r4[0] = r8;
            r4[1] = r7;
            r6 = Reflect.apply(r5, r6, [r4]);
            r5 = r6.then;
            r4 = make35153(r3);
            r4 = Reflect.apply(r5, r6, [r4]);
            r3 = make35154(r3);
            return r3;
        }
      }
    }, env);
  }

  // F29174 · t9
  function make29174(env) {
    return H.capture(function t9() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r3 = r5[23];
      if (!(r3)) {
        r9 = r5[25];
        if (r9) {
          r10 = r5[16];
          r3 = r10.length;
          r0 = 0;
          if (!(r3 === r0)) {
            r7 = env.p;
            r4 = r7[0];
            r3 = r7[1];
            r6 = r3[11];
            r1 = void 0;
            r6 = Reflect.apply(r4, r1, [r6]);
            r8 = r6.buildHealthContext;
            r6 = {session: null, networkType: null, phoneAddress: null, routes: null, deviceReachable: null, diag: null, credentialOk: null, channel: null, checkedAt: null};
            r11 = r5[4];
            r11 = r11.session;
            r6.session = r11;
            r11 = r3[12];
            r11 = Reflect.apply(r4, r1, [r11]);
            r11 = r11.currentNetworkType;
            r11 = Reflect.apply(r11, r1, []);
            r6.networkType = r11;
            r11 = r3[12];
            r11 = Reflect.apply(r4, r1, [r11]);
            r11 = r11.currentNetworkAddress;
            r11 = Reflect.apply(r11, r1, []);
            r6.phoneAddress = r11;
            r6.routes = r10;
            r10 = r5[18];
            r6.deviceReachable = r10;
            r10 = r5[13];
            r6.diag = r10;
            r10 = r5[5];
            r2 = !r10;
            r6.credentialOk = r2;
            r10 = r5[3];
            r6.channel = r10;
            r6.checkedAt = r9;
            r6 = Reflect.apply(r8, r1, [r6]);
            r8 = r3[13];
            r8 = Reflect.apply(r4, r1, [r8]);
            r8 = r8.reportNetworkHealth;
            r5 = r5[1];
            r8 = Reflect.apply(r8, r1, [r5, r6]);
            r8 = r3[14];
            r8 = Reflect.apply(r4, r1, [r8]);
            r8 = r8.evaluateNetworkHealth;
            r8 = Reflect.apply(r8, r1, [r6]);
            r3 = r3[15];
            r3 = Reflect.apply(r4, r1, [r3]);
            r4 = r3.recordNetworkCheck;
            r3 = {show: null, reason: null, badRoutes: null, networkType: null, sameLan: null, deviceReachable: null, configured: null, channel: null};
            r9 = r8.show;
            r3.show = r9;
            r9 = r8.reason;
            r3.reason = r9;
            r9 = r8.problems;
            r8 = r9.map;
            r7 = r7[18];
            r7 = Reflect.apply(r8, r9, [r7]);
            r3.badRoutes = r7;
            r7 = r6.networkType;
            r3.networkType = r7;
            r7 = r6.sameLan;
            r3.sameLan = r7;
            r7 = r6.deviceReachable;
            r3.deviceReachable = r7;
            r7 = r6.configured;
            r3.configured = r7;
            r6 = r6.channel;
            r3.channel = r6;
            r3 = Reflect.apply(r4, r1, [r5, r3]);
            return r1;
          }
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F29175 · _t
  function make29175(env) {
    return H.capture(function _t(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r1 = arg1;
      r2 = r3[18];
      r0 = false;
      if (!(!(r2 === r0))) {
        r4 = r1.state;
        r2 = "reachable";
        if (!(!(r4 === r2))) {
          r2 = {};
          r6 = r2;
          r5 = r1;
          r4 = H.spread(r6, r5);
          r4 = "unreachable";
          H.own(r2, "state", r4);
          r0 = void 0;
          H.own(r2, "latencyMs", r0);
          r4 = r3[8];
          r3 = "svc.net.noAnswer";
          r3 = Reflect.apply(r4, r0, [r3]);
          H.own(r2, "note", r3);
          return r2;
        }
      }
      return r1;
    }, env);
  }

  // F29176 · _t2
  function make29176(env) {
    return H.capture(function _t2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = r4[29];
            r0 = void 0;
            r2 = arg1;
            r3 = Reflect.apply(r3, r0, [r2]);
            r2 = r3.state;
            r7 = "reachable";
            if (!(r2 === r7)) { block = 43; continue; }
            r2 = r4[18];
            r1 = null;
            if (r2 === r1) { block = 308; continue; }
          case 43:
            r2 = r3.state;
            if (r2 === r7) { block = 109; continue; }
            r5 = r4[8];
            r8 = r3.state;
            r2 = "devices.network.missing";
            r6 = "missing";
            if (r8 === r6) { block = 99; continue; }
            r9 = r3.state;
            r6 = "devices.network.unreachable";
            r8 = "unverified";
            if (!(r9 === r8)) { block = 96; continue; }
            r6 = "devices.network.unverified";
          case 96:
            r2 = r6;
          case 99:
            r5 = Reflect.apply(r5, r0, [r2]);
            block = 252; continue;
          case 109:
            r2 = r3.entryOnly;
            r6 = env.p;
            if (r2) { block = 176; continue; }
            r8 = r6[0];
            r2 = r6[1];
            r2 = r2[16];
            r2 = Reflect.apply(r8, r0, [r2]);
            r8 = r2.formatLatencyMs;
            r2 = r3.latencyMs;
            r2 = Reflect.apply(r8, r0, [r2]);
            r1 = null;
            if (!(r2 == r1)) { block = 174; continue; }
            r9 = r4[8];
            r8 = "devices.network.reachable";
            r2 = Reflect.apply(r9, r0, [r8]);
          case 174:
            block = 249; continue;
          case 176:
            r9 = r4[8];
            r8 = r6[0];
            r6 = r6[1];
            r6 = r6[16];
            r6 = Reflect.apply(r8, r0, [r6]);
            r8 = r6.formatLatencyMs;
            r6 = r3.latencyMs;
            r6 = Reflect.apply(r8, r0, [r6]);
            r1 = null;
            if (!(r6 == r1)) { block = 229; continue; }
            r8 = "devices.network.reachable";
            r6 = Reflect.apply(r9, r0, [r8]);
          case 229:
            r8 = {latency: null};
            r8.latency = r6;
            r6 = "svc.net.entryLatency";
            r2 = Reflect.apply(r9, r0, [r6, r8]);
          case 249:
            r5 = r2;
          case 252:
            r2 = {value: null, note: null, shown: null};
            r2.value = r5;
            r8 = r3.state;
            r6 = "missing";
            r5 = void 0;
            if (r8 === r6) { block = 298; continue; }
            r6 = r3.state;
            r5 = void 0;
            if (r6 === r7) { block = 298; continue; }
            r5 = r3.note;
          case 298:
            r2.note = r5;
            r2.shown = r3;
            return r2;
          case 308:
            r2 = {value: null, note: void 0, shown: null};
            r5 = r4[8];
            r4 = "netdiag.pathPending";
            r4 = Reflect.apply(r5, r0, [r4]);
            r2.value = r4;
            r2.shown = r3;
            return r2;
        }
      }
    }, env);
  }

  // F29177
  function make29177(env) {
    return H.capture(function fn29177(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = H.scope(null);
      r5 = arg1;
      r2[0] = r5;
      r4 = r5.id;
      r3 = r4.startsWith;
      r1 = "custom:";
      r1 = Reflect.apply(r3, r4, [r1]);
      if (!(r1)) {
        return r5;
      }
      r1 = env;
      r4 = r1[28];
      r3 = r4.find;
      r2 = make35155(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      if (!(r2)) {
        r3 = {};
        r9 = r3;
        r8 = r5;
        r4 = H.spread(r9, r8);
        r6 = r1[8];
        r7 = r1[23];
        r4 = "netdiag.readFailed";
        if (r7) {
          r4 = "devices.network.checking";
        }
        r0 = void 0;
        r4 = Reflect.apply(r6, r0, [r4]);
        H.own(r3, "value", r4);
        return r3;
      }
      r1 = r1[30];
      r0 = void 0;
      r2 = Reflect.apply(r1, r0, [r2]);
      r4 = r2.value;
      r3 = r2.shown;
      r1 = {};
      r9 = r1;
      r8 = r5;
      r5 = H.spread(r9, r8);
      H.own(r1, "value", r4);
      r4 = r3.state;
      r3 = "unreachable";
      r0 = r4 === r3;
      H.own(r1, "bad", r0);
      r2 = r2.note;
      H.own(r1, "note", r2);
      return r1;
    }, env);
  }

  // F29178 · _t4
  function make29178(env) {
    return H.capture(function _t4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r3 = r2.id;
      r1 = "cloudflare";
      if (!(r3 === r1)) {
        r3 = r2.id;
        r1 = "lineStateUnknown";
        r1 = r3 === r1;
        if (!(r1)) {
          r4 = r2.id;
          r3 = r4.startsWith;
          r2 = "custom:";
          r1 = Reflect.apply(r3, r4, [r2]);
        }
      } else {
        r2 = env;
        r2 = r2[4];
        r2 = r2.session;
        r3 = r2.hostCloudflare;
        r0 = null;
        r0 = r3 == r0;
        r2 = void 0;
        if (!(r0)) {
          r2 = r3.enabled;
        }
        r0 = false;
        r1 = r2 !== r0;
      }
      return r1;
    }, env);
  }

  // F29179
  function make29179(env) {
    return H.capture(function fn29179(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = H.scope(null);
      r2 = arg1;
      r1[0] = r2;
      r2 = env;
      r3 = r2[16];
      r2 = r3.find;
      r1 = make35156(r1);
      r2 = Reflect.apply(r2, r3, [r1]);
      r1 = r2;
      if (r1) {
        r3 = r2.state;
        r2 = "missing";
        r1 = r3 === r2;
      }
      r0 = !r1;
      return r0;
    }, env);
  }

  // F29180 · t31
  function make29180(env) {
    return H.capture(function t31() {
      const value = env[11];
      const get_p = env.p;
      const value2 = get_p[14];
      return value(value2);
    }, env);
  }

  // F29181 · t39
  function make29181(env) {
    return H.capture(function t39() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[18];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.requestNetworkReport;
      r4 = r2[1];
      r3 = r2[2];
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      r2 = r2[6];
      r1 = null;
      if (!(r2 == r1)) {
        r2 = Reflect.apply(r2, r0, []);
      }
      return r0;
    }, env);
  }

  // F29182 · t45
  function make29182(env) {
    return H.capture(function t45() {
      const value = env[11];
      const get_p = env.p;
      const value2 = get_p[13];
      return value(value2);
    }, env);
  }

  // F29183
  function make29183(env) {
    return H.capture(function fn29183(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r2 = env;
      r6 = arg1;
      r7 = env.p;
      r3 = r7[5];
      r5 = r3.jsx;
      r3 = r7[4];
      r4 = r3.default;
      r3 = {style: null, selectable: true, children: null};
      r8 = r7[19];
      r9 = r8.note;
      r8 = [];
      r8[0] = r9;
      r9 = {color: null};
      r10 = r2[9];
      r10 = r10.textMuted;
      r9.color = r10;
      r8[1] = r9;
      r3.style = r8;
      r8 = r6.at;
      r0 = 0;
      r1 = r8 > r0;
      r9 = "";
      r13 = r9;
      if (r1) {
        r8 = r7[0];
        r7 = r7[1];
        r7 = r7[21];
        r1 = void 0;
        r7 = Reflect.apply(r8, r1, [r7]);
        r8 = r7.formatMessageClock;
        r7 = r6.at;
        r2 = r2[8];
        r7 = Reflect.apply(r8, r1, [r7, r2]);
        r2 = " · ";
        r13 = r7 + r2;
      }
      r8 = arg2;
      r16 = r6.kind;
      r14 = r6.message;
      r2 = globalThis;
      r7 = H.globalValue("HermesInternal");
      r10 = r7.concat;
      r15 = " · ";
      r18 = r9;
      r17 = r13;
      r7 = Reflect.apply(r10, r18, [r17, r16, r15, r14]);
      r3.children = r7;
      r7 = r6.at;
      r2 = H.globalValue("HermesInternal");
      r6 = r2.concat;
      r2 = ":";
      r2 = Reflect.apply(r6, r9, [r7, r2, r8]);
      r1 = void 0;
      r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F29184
  function make29184(env) {
    return H.capture(function fn29184(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r3 = H.scope(null);
            r6 = arg1;
            r3[0] = r6;
            r5 = r8[16];
            r4 = r5.find;
            r3 = make35157(r3);
            r5 = Reflect.apply(r4, r5, [r3]);
            if (!r5) { block = 54; continue; }
            r4 = r5.state;
            r3 = "missing";
            if (r4 === r3) { block = 225; continue; }
          case 54:
            r1 = void 0;
            r3 = void 0;
            if (!r5) { block = 70; continue; }
            r4 = r8[30];
            r3 = Reflect.apply(r4, r1, [r5]);
          case 70:
            r10 = env.p;
            r4 = r10[5];
            r5 = r4.jsx;
            r4 = r10[8];
            r7 = {id: null, label: null, value: null, note: null, bad: null};
            r7.id = r6;
            r9 = r8[8];
            r10 = r10[7];
            r10 = r10[r6];
            r10 = Reflect.apply(r9, r1, [r10]);
            r7.label = r10;
            if (r3) { block = 146; continue; }
            r10 = r8[23];
            r8 = "netdiag.readFailed";
            if (!r10) { block = 139; continue; }
            r8 = "devices.network.checking";
          case 139:
            r8 = Reflect.apply(r9, r1, [r8]);
            block = 151; continue;
          case 146:
            r8 = r3.value;
          case 151:
            r7.value = r8;
            r0 = null;
            r0 = r3 == r0;
            r8 = void 0;
            if (r0) { block = 172; continue; }
            r8 = r3.note;
          case 172:
            r7.note = r8;
            r0 = false;
            if (!r3) { block = 202; continue; }
            r3 = r3.shown;
            r8 = r3.state;
            r3 = "unreachable";
            r0 = r8 === r3;
          case 202:
            r3 = {row: null};
            r7.bad = r0;
            r3.row = r7;
            r3 = Reflect.apply(r5, r1, [r4, r3, r6]);
            return r3;
          case 225:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F29185 · onPress
  function make29185(env) {
    return H.capture(function onPress() {
      const value = env[27];
      value.current = true;
      const value2 = env[12];
      const get_p = env.p;
      const value3 = get_p[9];
      value2(value3);
      return void 0;
    }, env);
  }

  // F35147
  function make35147(env) {
    return H.capture(function fn35147(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r0 = r1[0];
      if (r0) {
        r3 = arg1;
        r1 = env.p;
        r2 = r1[14];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r3]);
        r2 = r1[15];
        r1 = "ready";
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35148
  function make35148(env) {
    return H.capture(function fn35148() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[0];
      if (r0) {
        r1 = env.p;
        r2 = r1[15];
        r1 = "offline";
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35149 · onRoute
  function make35149(env) {
    return H.capture(function onRoute(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = H.scope(null);
      r2 = arg1;
      r1[0] = r2;
      r2 = env;
      r0 = r2[0];
      if (!(r0)) {
        r0 = void 0;
        return r0;
      }
      r2 = make37861(r1);
      r1[1] = r2;
      r2 = env.p;
      r2 = r2[17];
      r0 = void 0;
      r1 = make37862(r1);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F35150 · onDevice
  function make35150(env) {
    return H.capture(function onDevice(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[0];
      if (r0) {
        r4 = arg1;
        r3 = arg2;
        r1 = env.p;
        r2 = r1[19];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r4]);
        r2 = r1[20];
        r1 = globalThis;
        r1 = H.globalValue("Boolean");
        r1 = Reflect.apply(r1, r0, [r3]);
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35151 · onHint
  function make35151(env) {
    return H.capture(function onHint(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[0];
      if (r0) {
        r2 = arg1;
        r1 = env.p;
        r1 = r1[21];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35152
  function make35152(env) {
    return H.capture(function fn35152() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r0 = r2[0];
      if (r0) {
        r2 = env.p;
        r2 = r2[22];
        r1 = true;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35153
  function make35153(env) {
    return H.capture(function fn35153() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r0 = r2[0];
      if (r0) {
        r2 = env.p;
        r2 = r2[24];
        r1 = false;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F35154
  function make35154(env) {
    return H.capture(function fn35154() {
      env[0] = false;
      return void 0;
    }, env);
  }

  // F35155
  function make35155(env) {
    return H.capture(function fn35155(arg1) {
      const get_url = arg1.url;
      const value = env[0];
      const get_id = value.id;
      const get_slice = get_id.slice;
      const value2 = Reflect.apply(get_slice, get_id, [7]);
      return get_url === value2;
    }, env);
  }

  // F35156
  function make35156(env) {
    return H.capture(function fn35156(arg1) {
      const get_route = arg1.route;
      const value = env[0];
      return get_route === value;
    }, env);
  }

  // F35157
  function make35157(env) {
    return H.capture(function fn35157(arg1) {
      const get_route = arg1.route;
      const value = env[0];
      return get_route === value;
    }, env);
  }

  // F37861 · same
  function make37861(env) {
    return H.capture(function same(arg1) {
    }, env);
  }

  // F37862
  function make37862(env) {
    return H.capture(function fn37862(arg1) {
      const get_filter = arg1.filter;
      const value = make38757(env);
      const value2 = Reflect.apply(get_filter, arg1, [value]);
      const value3 = [];
      const value4 = H.append(value3, value2, 0);
      const value5 = env[0];
      H.own(value3, value4, value5, true);
      return value3;
    }, env);
  }

  // F38757
  function make38757(env) {
    return H.capture(function fn38757(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r4 = r3[1];
      if (!(typeof r4 === "function")) {
        r8 = "Trying to call a non-function";
        r4 = H.invalid(r8);
      }
      r4 = arg1;
      r3 = r3[0];
      r5 = r3.route;
      r6 = "custom";
      if (!(r5 === r6)) {
        r7 = r4.route;
        r5 = r3.route;
        r0 = r7 === r5;
      } else {
        r5 = r4.route;
        r1 = r5 === r6;
        if (r1) {
          r4 = r4.url;
          r3 = r3.url;
          r1 = r4 === r3;
        }
        r0 = r1;
      }
      r0 = !r0;
      return r0;
    }, env);
  }

  return make2813(void 0);
};
