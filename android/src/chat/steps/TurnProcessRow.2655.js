// Metro 2655 · TurnProcessRow
module.exports = function(H) {
  // F2656
  function make2656(env) {
    return H.capture(function module2655(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[11] = make17815(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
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
      scope[3] = imported3;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[5];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[6];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      scope[8] = 65536;
      const value16 = {steps: null, hasMore: false, count: 0, bytes: 0, loading: false};
      const value17 = [];
      value16.steps = value17;
      scope[9] = value16;
      const get_default5 = value4.default;
      const get_memo = get_default5.memo;
      const fn_TurnProcessRow = make17816(scope);
      const value18 = Reflect.apply(get_memo, get_default5, [fn_TurnProcessRow]);
      exports.default = value18;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value19 = {rowWrap: null, row: null, chevron: null, title: null, body: null};
      const value20 = {marginBottom: 16};
      value19.rowWrap = value20;
      const value21 = {flexDirection: "row", alignItems: "center", gap: 8, minHeight: 32, paddingHorizontal: 2, paddingBottom: 8, borderBottomWidth: null};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value21.borderBottomWidth = get_hairlineWidth;
      value19.row = value21;
      const value22 = {width: 16, height: 24, alignItems: "center", justifyContent: "center"};
      value19.chevron = value22;
      const value23 = {flex: 1, minWidth: 0, fontSize: 14, lineHeight: 24};
      value19.title = value23;
      const value24 = {paddingBottom: 8};
      value19.body = value24;
      const value25 = Reflect.apply(get_create, get_StyleSheet, [value19]);
      scope[10] = value25;
      return void 0;
    }, env);
  }

  // F17815 · _temp
  function make17815(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F17816 · TurnProcessRow
  function make17816(env) {
    return H.capture(function TurnProcessRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r10 = H.scope(env);
            r9 = arg1;
            r27 = r7[0];
            r26 = r7[1];
            r6 = r26[7];
            r2 = void 0;
            r6 = Reflect.apply(r27, r2, [r6]);
            r6 = r6.c;
            r0 = 57;
            r8 = Reflect.apply(r6, r2, [r0]);
            r23 = r9.status;
            r22 = r9.elapsedMs;
            r24 = r9.steps;
            r10[0] = r24;
            r6 = r9.expanded;
            r11 = r9.onToggle;
            r40 = r9.api;
            r10[1] = r40;
            r39 = r9.sessionId;
            r10[2] = r39;
            r37 = r9.address;
            r10[3] = r37;
            r36 = r9.current;
            r35 = r9.reasons;
            r31 = r9.focusStep;
            r19 = r9.headerTrailing;
            r28 = r9.processFooter;
            r13 = r9.turn;
            r10[4] = r13;
            r16 = r9.stepsTruncated;
            r10[5] = r16;
            r17 = r9.stepCount;
            r10[6] = r17;
            r3 = false;
            r12 = false;
            if (r6 === r2) { block = 171; continue; }
            r12 = r6;
          case 171:
            r6 = r26[8];
            r6 = Reflect.apply(r27, r2, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r2, []);
            r21 = r6.colors;
            r6 = r26[9];
            r6 = Reflect.apply(r27, r2, [r6]);
            r6 = r6.useT;
            r14 = Reflect.apply(r6, r2, []);
            r6 = r8[0];
            if (!(r6 === r37)) { block = 250; continue; }
            r6 = r8[1];
            if (!(r6 === r40)) { block = 250; continue; }
            r6 = r8[2];
            if (!(r6 === r39)) { block = 250; continue; }
            r6 = r8[3];
            if (!(r6 === r13)) { block = 250; continue; }
            r15 = r8[4];
            block = 369; continue;
          case 250:
            r9 = "";
            r6 = r9;
            if (!r40) { block = 332; continue; }
            r6 = r9;
            if (!r39) { block = 332; continue; }
            r6 = r9;
            if (!(typeof r13 === "number")) { block = 332; continue; }
            r9 = r26[10];
            r9 = Reflect.apply(r27, r2, [r9]);
            r18 = r9.stepStoreKey;
            r9 = r26[11];
            r9 = Reflect.apply(r27, r2, [r9]);
            r20 = r9.sessionDeviceId;
            r9 = r40.session;
            r44 = Reflect.apply(r20, r2, [r9]);
            r45 = void 0;
            r43 = r39;
            r42 = r13;
            r41 = r37;
            r6 = Reflect.apply(r18, r45, [r44, r43, r42, r41]);
          case 332:
            r0 = 0;
            r8[r0] = r37;
            r0 = 1;
            r8[r0] = r40;
            r0 = 2;
            r8[r0] = r39;
            r0 = 3;
            r8[r0] = r13;
            r0 = 4;
            r8[r0] = r6;
            r15 = r6;
          case 369:
            r10[7] = r15;
            r6 = "";
            r4 = r15 !== r6;
            r10[8] = r4;
            r6 = r8[5];
            if (!(r6 === r15)) { block = 399; continue; }
            r25 = r8[6];
            block = 421; continue;
          case 399:
            r6 = make28243(r10);
            r0 = 5;
            r8[r0] = r15;
            r0 = 6;
            r8[r0] = r6;
            r25 = r6;
          case 421:
            r6 = r8[7];
            if (!(r6 === r15)) { block = 435; continue; }
            r20 = r8[8];
            block = 457; continue;
          case 435:
            r6 = make28244(r10);
            r0 = 7;
            r8[r0] = r15;
            r0 = 8;
            r8[r0] = r6;
            r20 = r6;
          case 457:
            r6 = r7[2];
            r18 = r6.default;
            r9 = r18.useSyncExternalStore;
            r33 = Reflect.apply(r9, r18, [r25, r20, r20]);
            r9 = r8[9];
            if (!(r9 === r37)) { block = 517; continue; }
            r9 = r8[10];
            if (!(r9 === r40)) { block = 517; continue; }
            r9 = r8[11];
            if (!(r9 === r39)) { block = 517; continue; }
            r9 = r8[12];
            if (!(r9 === r13)) { block = 517; continue; }
            r20 = r8[13];
            block = 560; continue;
          case 517:
            r9 = make28245(r10);
            r0 = 9;
            r8[r0] = r37;
            r0 = 10;
            r8[r0] = r40;
            r0 = 11;
            r8[r0] = r39;
            r0 = 12;
            r8[r0] = r13;
            r0 = 13;
            r8[r0] = r9;
            r20 = r9;
          case 560:
            r10[9] = r20;
            r9 = r8[14];
            if (!(r9 === r20)) { block = 586; continue; }
            r9 = r8[15];
            if (!(r9 === r15)) { block = 586; continue; }
            r34 = r8[16];
            block = 615; continue;
          case 586:
            r9 = make28246(r10);
            r0 = 14;
            r8[r0] = r20;
            r0 = 15;
            r8[r0] = r15;
            r0 = 16;
            r8[r0] = r9;
            r34 = r9;
          case 615:
            r9 = r8[17];
            if (!(r9 === r20)) { block = 637; continue; }
            r9 = r8[18];
            if (!(r9 === r15)) { block = 637; continue; }
            r32 = r8[19];
            block = 666; continue;
          case 637:
            r9 = make28247(r10);
            r0 = 17;
            r8[r0] = r20;
            r0 = 18;
            r8[r0] = r15;
            r0 = 19;
            r8[r0] = r9;
            r32 = r9;
          case 666:
            if (!r4) { block = 686; continue; }
            r9 = r33.steps;
            r9 = r9.length;
            r0 = 0;
            if (r9 > r0) { block = 701; continue; }
          case 686:
            r5 = null;
            r9 = r24;
            if (!(r9 == r5)) { block = 699; continue; }
            r9 = [];
          case 699:
            block = 707; continue;
          case 701:
            r9 = r33.steps;
          case 707:
            r13 = r26[12];
            r13 = Reflect.apply(r27, r2, [r13]);
            r13 = r13.turnProcessSummary;
            r41 = Reflect.apply(r13, r2, [r9, r14]);
            r13 = r26[12];
            r13 = Reflect.apply(r27, r2, [r13]);
            r13 = r13.turnProcessLabel;
            r45 = void 0;
            r44 = r23;
            r43 = r22;
            r42 = r14;
            r23 = Reflect.apply(r13, r45, [r44, r43, r42, r41]);
            r13 = globalThis;
            r13 = H.globalValue("Boolean");
            r38 = r9;
            r9 = r4;
            if (r9) { block = 795; continue; }
            r18 = r38;
            if (!r18) { block = 792; continue; }
            r22 = r38.length;
            r0 = 0;
            r18 = r22 > r0;
          case 792:
            r9 = r18;
          case 795:
            if (!r9) { block = 801; continue; }
            r9 = r40;
          case 801:
            if (!r9) { block = 807; continue; }
            r9 = r39;
          case 807:
            r22 = Reflect.apply(r13, r2, [r9]);
            r9 = r22;
            if (!r9) { block = 821; continue; }
            r9 = r12;
          case 821:
            r10[10] = r9;
            r18 = void 0;
            if (!r22) { block = 833; continue; }
            r18 = r11;
          case 833:
            r12 = r6.default;
            r11 = r12.useRef;
            r11 = Reflect.apply(r11, r12, [r3]);
            r10[11] = r11;
            r12 = r6.default;
            r11 = r12.useRef;
            r3 = null;
            r11 = Reflect.apply(r11, r12, [r3]);
            r10[12] = r11;
            r11 = r8[20];
            if (!(r11 === r24)) { block = 939; continue; }
            r11 = r8[21];
            if (!(r11 === r20)) { block = 939; continue; }
            r11 = r8[22];
            if (!(r11 === r9)) { block = 939; continue; }
            r11 = r8[23];
            if (!(r11 === r17)) { block = 939; continue; }
            r11 = r8[24];
            if (!(r11 === r16)) { block = 939; continue; }
            r11 = r8[25];
            if (!(r11 === r15)) { block = 939; continue; }
            r11 = r8[26];
            if (!(r11 === r4)) { block = 939; continue; }
            r12 = r8[27];
            r11 = r8[28];
            block = 1045; continue;
          case 939:
            r10 = make28248(r10);
            r13 = [];
            r13[0] = r9;
            r13[1] = r15;
            r13[2] = r4;
            r13[3] = r20;
            r13[4] = r24;
            r13[5] = r16;
            r13[6] = r17;
            r0 = 20;
            r8[r0] = r24;
            r0 = 21;
            r8[r0] = r20;
            r0 = 22;
            r8[r0] = r9;
            r0 = 23;
            r8[r0] = r17;
            r0 = 24;
            r8[r0] = r16;
            r0 = 25;
            r8[r0] = r15;
            r0 = 26;
            r8[r0] = r4;
            r0 = 27;
            r8[r0] = r10;
            r0 = 28;
            r8[r0] = r13;
            r11 = r13;
            r12 = r10;
          case 1045:
            r10 = r6.default;
            r6 = r10.useEffect;
            r6 = Reflect.apply(r6, r10, [r12, r11]);
            r6 = r7[3];
            r12 = r6.View;
            r11 = r7[10];
            r10 = null;
            if (!r38) { block = 1317; continue; }
            r10 = null;
            if (!r40) { block = 1317; continue; }
            r10 = null;
            if (!r39) { block = 1317; continue; }
            r25 = r7[7];
            r16 = r25.jsx;
            r13 = r7[4];
            r15 = r13.default;
            r13 = {open: null, sessionId: null, children: null};
            r13.open = r9;
            r13.sessionId = r39;
            r24 = r25.jsxs;
            r20 = r6.View;
            r17 = {style: null, children: null};
            r29 = r11.body;
            r17.style = r29;
            r30 = r25.jsx;
            r25 = r7[5];
            r29 = r25.default;
            r25 = {api: null, sessionId: null, steps: null, address: null, followLatest: true, current: null, reasons: null, focusStep: null, onLoadMore: null, hasMore: null, loadingMore: null, loadError: null, retry: null};
            r25.api = r40;
            r25.sessionId = r39;
            r25.steps = r38;
            r25.address = r37;
            r25.current = r36;
            r25.reasons = r35;
            r25.focusStep = r31;
            r31 = void 0;
            if (!r4) { block = 1219; continue; }
            r31 = r34;
          case 1219:
            r25.onLoadMore = r31;
            r31 = void 0;
            if (!r4) { block = 1234; continue; }
            r31 = r33.hasMore;
          case 1234:
            r25.hasMore = r31;
            r31 = void 0;
            if (!r4) { block = 1249; continue; }
            r31 = r33.loading;
          case 1249:
            r25.loadingMore = r31;
            r31 = void 0;
            if (!r4) { block = 1263; continue; }
            r31 = r33.error;
          case 1263:
            r25.loadError = r31;
            r31 = void 0;
            if (!r4) { block = 1275; continue; }
            r31 = r32;
          case 1275:
            r25.retry = r31;
            r29 = Reflect.apply(r30, r2, [r29, r25]);
            r25 = [];
            r25[0] = r29;
            r25[1] = r28;
            r17.children = r25;
            r17 = Reflect.apply(r24, r2, [r20, r17]);
            r13.children = r17;
            r10 = Reflect.apply(r16, r2, [r15, r13]);
          case 1317:
            r20 = r6.Pressable;
            r6 = r8[29];
            if (!(r6 === r9)) { block = 1336; continue; }
            r17 = r8[30];
            block = 1363; continue;
          case 1336:
            r6 = {expanded: null};
            r6.expanded = r9;
            r0 = 29;
            r8[r0] = r9;
            r0 = 30;
            r8[r0] = r6;
            r17 = r6;
          case 1363:
            r13 = "chat.a11y.rowCollapsed";
            if (!r9) { block = 1374; continue; }
            r13 = "chat.a11y.rowExpanded";
          case 1374:
            r6 = {label: null};
            r6.label = r23;
            r16 = Reflect.apply(r14, r2, [r13, r6]);
            r4 = !r22;
            r13 = r8[31];
            r6 = r21.border;
            if (!(r13 === r6)) { block = 1412; continue; }
            r15 = r8[32];
            block = 1466; continue;
          case 1412:
            r13 = r11.row;
            r6 = [];
            r6[0] = r13;
            r13 = {borderBottomColor: null};
            r14 = r21.border;
            r13.borderBottomColor = r14;
            r6[1] = r13;
            r13 = r21.border;
            r0 = 31;
            r8[r0] = r13;
            r0 = 32;
            r8[r0] = r6;
            r15 = r6;
          case 1466:
            r13 = r8[33];
            r6 = r21.textSecondary;
            if (!(r13 === r6)) { block = 1485; continue; }
            r13 = r8[34];
            block = 1539; continue;
          case 1485:
            r14 = r11.title;
            r6 = [];
            r6[0] = r14;
            r14 = {color: null};
            r24 = r21.textSecondary;
            r14.color = r24;
            r6[1] = r14;
            r14 = r21.textSecondary;
            r0 = 33;
            r8[r0] = r14;
            r0 = 34;
            r8[r0] = r6;
            r13 = r6;
          case 1539:
            r6 = r8[35];
            if (!(r6 === r23)) { block = 1561; continue; }
            r6 = r8[36];
            if (!(r6 === r13)) { block = 1561; continue; }
            r14 = r8[37];
            block = 1627; continue;
          case 1561:
            r6 = r7[7];
            r25 = r6.jsx;
            r6 = r7[6];
            r24 = r6.default;
            r6 = {style: null, numberOfLines: 1, children: null};
            r6.style = r13;
            r6.children = r23;
            r6 = Reflect.apply(r25, r2, [r24, r6]);
            r0 = 35;
            r8[r0] = r23;
            r0 = 36;
            r8[r0] = r13;
            r0 = 37;
            r8[r0] = r6;
            r14 = r6;
          case 1627:
            r6 = r8[38];
            if (!(r6 === r22)) { block = 1665; continue; }
            r13 = r8[39];
            r6 = r21.textSecondary;
            if (!(r13 === r6)) { block = 1665; continue; }
            r6 = r8[40];
            if (!(r6 === r9)) { block = 1665; continue; }
            r13 = r8[41];
            block = 1821; continue;
          case 1665:
            r6 = null;
            if (!r22) { block = 1785; continue; }
            r28 = r7[7];
            r25 = r28.jsx;
            r23 = r26[14];
            r23 = Reflect.apply(r27, r2, [r23]);
            r24 = r23.SpringRotate;
            r0 = 90;
            if (!r9) { block = 1706; continue; }
            r0 = -90;
          case 1706:
            r23 = {degrees: null, style: null, children: null};
            r23.degrees = r0;
            r29 = r11.chevron;
            r23.style = r29;
            r28 = r28.jsx;
            r26 = r26[15];
            r26 = Reflect.apply(r27, r2, [r26]);
            r27 = r26.IconChevronRightOutline14;
            r26 = {size: 14, color: null};
            r29 = r21.textSecondary;
            r26.color = r29;
            r26 = Reflect.apply(r28, r2, [r27, r26]);
            r23.children = r26;
            r6 = Reflect.apply(r25, r2, [r24, r23]);
          case 1785:
            r0 = 38;
            r8[r0] = r22;
            r21 = r21.textSecondary;
            r0 = 39;
            r8[r0] = r21;
            r0 = 40;
            r8[r0] = r9;
            r0 = 41;
            r8[r0] = r6;
            r13 = r6;
          case 1821:
            r6 = r8[42];
            if (!(r6 === r20)) { block = 1902; continue; }
            r6 = r8[43];
            if (!(r6 === r19)) { block = 1902; continue; }
            r6 = r8[44];
            if (!(r6 === r18)) { block = 1902; continue; }
            r6 = r8[45];
            if (!(r6 === r17)) { block = 1902; continue; }
            r6 = r8[46];
            if (!(r6 === r16)) { block = 1902; continue; }
            r6 = r8[47];
            if (!(r6 === r4)) { block = 1902; continue; }
            r6 = r8[48];
            if (!(r6 === r15)) { block = 1902; continue; }
            r6 = r8[49];
            if (!(r6 === r14)) { block = 1902; continue; }
            r6 = r8[50];
            if (!(r6 === r13)) { block = 1902; continue; }
            r9 = r8[51];
            block = 2040; continue;
          case 1902:
            r6 = r7[7];
            r21 = r6.jsxs;
            r6 = {accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, disabled: null, onPress: null, style: null, children: null};
            r6.accessibilityState = r17;
            r6.accessibilityLabel = r16;
            r6.disabled = r4;
            r6.onPress = r18;
            r6.style = r15;
            r22 = [];
            r22[0] = r14;
            r22[1] = r19;
            if (r39?.startsWith('codex-')) r22[2] = r13;
            r6.children = r22;
            r6 = Reflect.apply(r21, r2, [r20, r6]);
            r0 = 42;
            r8[r0] = r20;
            r0 = 43;
            r8[r0] = r19;
            r0 = 44;
            r8[r0] = r18;
            r0 = 45;
            r8[r0] = r17;
            r0 = 46;
            r8[r0] = r16;
            r0 = 47;
            r8[r0] = r4;
            r0 = 48;
            r8[r0] = r15;
            r0 = 49;
            r8[r0] = r14;
            r0 = 50;
            r8[r0] = r13;
            r0 = 51;
            r8[r0] = r6;
            r9 = r6;
          case 2040:
            r6 = r8[52];
            if (!(r6 === r12)) { block = 2084; continue; }
            r13 = r8[53];
            r6 = r11.rowWrap;
            if (!(r13 === r6)) { block = 2084; continue; }
            r6 = r8[54];
            if (!(r6 === r10)) { block = 2084; continue; }
            r6 = r8[55];
            if (!(r6 === r9)) { block = 2084; continue; }
            r6 = r8[56];
            block = 2175; continue;
          case 2084:
            r7 = r7[7];
            r13 = r7.jsxs;
            r7 = {style: null, children: null};
            r14 = r11.rowWrap;
            r7.style = r14;
            r14 = [];
            r14[0] = r10;
            r14[1] = r9;
            r7.children = r14;
            r7 = Reflect.apply(r13, r2, [r12, r7]);
            r0 = 52;
            r8[r0] = r12;
            r11 = r11.rowWrap;
            r0 = 53;
            r8[r0] = r11;
            r0 = 54;
            r8[r0] = r10;
            r0 = 55;
            r8[r0] = r9;
            r0 = 56;
            r8[r0] = r7;
            r6 = r7;
          case 2175:
            return r6;
        }
      }
    }, env);
  }

  // F28243 · t3
  function make28243(env) {
    return H.capture(function t3(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = r1[7];
      r1 = env.p;
      if (!(r3)) {
        r2 = r1[11];
        return r2;
      }
      r2 = arg1;
      r4 = r1[0];
      r1 = r1[1];
      r1 = r1[10];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.subscribeStepPages;
      r1 = Reflect.apply(r1, r0, [r3, r2]);
      return r1;
    }, env);
  }

  // F28244 · t4
  function make28244(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r3 = r1[7];
      r2 = env.p;
      if (!(r3)) {
        r1 = r2[9];
      } else {
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[10];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.stepPagesSnapshot;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F28245 · t5
  function make28245(env) {
    return H.capture(function t5(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r0 = env;
      r7 = r0[1];
      if (r7) {
        r6 = r0[2];
        if (r6) {
          r5 = r0[4];
          if (!(!(typeof r5 === "number"))) {
            r8 = arg1;
            r11 = arg2;
            r10 = arg3;
            r1 = r7.sessionTurnSteps;
            r9 = r0[3];
            r14 = r7;
            r13 = r6;
            r12 = r5;
            r0 = Reflect.apply(r1, r14, [r13, r12, r11, r10, r9, r8]);
            return r0;
          }
        }
      }
      r0 = globalThis;
      r2 = H.globalValue("Error");
      r1 = void 0;
      r13 = "step page target missing";
      r14 = r1;
      r0 = Reflect.construct(r2, [r13]);
      r0 = H.isObject(r0) ? r0 : r1;
      throw r0;
    }, env);
  }

  // F28246 · t6
  function make28246(env) {
    return H.capture(function t6() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r4 = r2[7];
      r0 = void 0;
      if (!(r4)) {
        return r0;
      }
      r5 = env.p;
      r6 = r5[0];
      r3 = r5[1];
      r3 = r3[10];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r3.loadMoreStepPages;
      r2 = r2[9];
      r1 = r5[8];
      r2 = Reflect.apply(r3, r0, [r4, r2, r1]);
      return r0;
    }, env);
  }

  // F28247 · t7
  function make28247(env) {
    return H.capture(function t7() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r4 = r2[7];
      r0 = void 0;
      if (!(r4)) {
        return r0;
      }
      r5 = env.p;
      r6 = r5[0];
      r3 = r5[1];
      r3 = r3[10];
      r3 = Reflect.apply(r6, r0, [r3]);
      r3 = r3.retryStepPages;
      r2 = r2[9];
      r1 = r5[8];
      r2 = Reflect.apply(r3, r0, [r4, r2, r1]);
      return r0;
    }, env);
  }

  // F28248 · t8
  function make28248(env) {
    return H.capture(function t8() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r7 = r4[10];
            r5 = r7;
            if (!r5) { block = 25; continue; }
            r6 = r4[11];
            r6 = r6.current;
            r5 = !r6;
          case 25:
            r6 = r4[11];
            r6.current = r7;
            if (!r5) { block = 45; continue; }
            r6 = r4[7];
            if (r6) { block = 49; continue; }
          case 45:
            r2 = void 0;
            return r2;
          case 49:
            r7 = env.p;
            r8 = r7[0];
            r5 = r7[1];
            r9 = r5[13];
            r2 = void 0;
            r9 = Reflect.apply(r8, r2, [r9]);
            r12 = r9.initialStepPageState;
            r11 = r4[0];
            r1 = null;
            if (!(r11 == r1)) { block = 91; continue; }
            r11 = [];
          case 91:
            r10 = r4[5];
            r9 = r4[6];
            r12 = Reflect.apply(r12, r2, [r11, r10, r9]);
            r1 = r4[8];
            if (!r1) { block = 130; continue; }
            r9 = r12.steps;
            r9 = r9.length;
            r0 = 0;
            r1 = r9 === r0;
          case 130:
            r9 = r5[10];
            r9 = Reflect.apply(r8, r2, [r9]);
            r10 = r9.ensureStepPages;
            r9 = r12;
            if (!r1) { block = 174; continue; }
            r11 = {};
            r15 = r11;
            r14 = r12;
            r12 = H.spread(r15, r14);
            r3 = true;
            H.own(r11, "hasMore", r3);
            r9 = r11;
          case 174:
            r9 = Reflect.apply(r10, r2, [r6, r9]);
            if (!r1) { block = 232; continue; }
            r9 = r4[12];
            r10 = r9.current;
            if (r10 === r6) { block = 232; continue; }
            r9.current = r6;
            r5 = r5[10];
            r5 = Reflect.apply(r8, r2, [r5]);
            r5 = r5.loadMoreStepPages;
            r4 = r4[9];
            r1 = r7[8];
            r4 = Reflect.apply(r5, r2, [r6, r4, r1]);
          case 232:
            return r2;
        }
      }
    }, env);
  }

  return make2656(void 0);
};
