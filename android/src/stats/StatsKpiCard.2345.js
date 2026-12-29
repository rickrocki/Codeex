// Metro 2345 · StatsKpiCard
module.exports = function(H) {
  // F2346
  function make2346(env) {
    return H.capture(function module2345(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[10] = make16330(void 0);
      scope[11] = make16332(void 0);
      scope[16] = make16334(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.KPI_GRID_MIN_WIDTH = void 0;
      exports.KPI_GRID_ONE_ROW_WIDTH = void 0;
      exports.StatsKpiCard = make16329(scope);
      exports.StatsModelCard = make16331(scope);
      exports.StatsSessionRow = make16333(scope);
      exports.kpiPerRow = make16328(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[4];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value7;
      const value8 = dependencies[3];
      const imported6 = metroRequire(value8);
      const get_default3 = imported6.default;
      const value9 = dependencies[5];
      const imported7 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value10;
      const value11 = dependencies[0];
      const imported8 = metroRequire(value11);
      const get_default4 = imported8.default;
      const value12 = dependencies[6];
      const imported9 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[5] = value13;
      const value14 = dependencies[0];
      const imported10 = metroRequire(value14);
      const get_default5 = imported10.default;
      const value15 = dependencies[7];
      const imported11 = metroRequire(value15);
      const value16 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[6] = value16;
      const value17 = dependencies[8];
      const imported12 = metroRequire(value17);
      scope[7] = imported12;
      exports.KPI_GRID_MIN_WIDTH = 400;
      scope[8] = 400;
      exports.KPI_GRID_ONE_ROW_WIDTH = 900;
      scope[9] = 900;
      scope[12] = 28;
      scope[13] = 3;
      const get_5 = 12.5;
      scope[14] = get_5;
      const global_Math = H.globalValue("Math");
      const get_PI = global_Math.PI;
      const value18 = 2 * get_PI;
      const value19 = value18 * get_5;
      scope[15] = value19;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value20 = {card: null, cardHead: null, kpiGrid: null, kpiCell: null, kpiLabel: null, kpiValue: null, kpiSub: null, kpiSubPlaceholder: null, compositionBlock: null, compositionHead: null, compositionTitle: null, compositionSource: null, modelRow: null, modelHead: null, modelName: null, modelBilled: null, modelMeta: null, modelTrack: null, modelFill: null, sessionCard: null, sessionCardGone: null, sessionHead: null, sessionHeadText: null, sessionWhere: null, sessionTitle: null, sessionTime: null, sessionBody: null, shareRing: null, shareText: null, sessionStatLine: null, statValue: null, statLabel: null, goneBadge: null, goneText: null};
      const value21 = {borderRadius: 12, borderCurve: "continuous", borderWidth: null, padding: 14, marginTop: 10};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value21.borderWidth = get_hairlineWidth;
      value20.card = value21;
      const value22 = {flexDirection: "row", alignItems: "center", marginBottom: 2};
      value20.cardHead = value22;
      const value23 = {flexDirection: "row", flexWrap: "wrap"};
      value20.kpiGrid = value23;
      const value24 = {paddingVertical: 5, paddingHorizontal: 4, alignItems: "center"};
      value20.kpiCell = value24;
      const value25 = {fontSize: 10.5, letterSpacing: 0.2, textAlign: "center"};
      value20.kpiLabel = value25;
      const value26 = {fontSize: 19, fontWeight: "700", marginTop: 1, textAlign: "center"};
      value20.kpiValue = value26;
      const value27 = {fontSize: 9.5, marginTop: 1, textAlign: "center"};
      value20.kpiSub = value27;
      const value28 = {height: 13};
      value20.kpiSubPlaceholder = value28;
      const value29 = {borderTopWidth: null, marginTop: 10, paddingTop: 10};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value29.borderTopWidth = get_hairlineWidth2;
      value20.compositionBlock = value29;
      const value30 = {flexDirection: "row", alignItems: "center"};
      value20.compositionHead = value30;
      const value31 = {flex: 1, minWidth: 0, fontSize: 12, fontWeight: "600", lineHeight: 17};
      value20.compositionTitle = value31;
      const value32 = {flexShrink: 1, maxWidth: "60%", marginLeft: 8, fontSize: 10, lineHeight: 15, textAlign: "right"};
      value20.compositionSource = value32;
      const value33 = {marginTop: 10};
      value20.modelRow = value33;
      const value34 = {flexDirection: "row", alignItems: "center", gap: 7};
      value20.modelHead = value34;
      const value35 = {flex: 1, minWidth: 0, fontSize: 12.5, fontWeight: "600"};
      value20.modelName = value35;
      const value36 = {fontSize: 12, fontWeight: "600"};
      value20.modelBilled = value36;
      const value37 = {fontSize: 10.5, marginTop: 3};
      value20.modelMeta = value37;
      const value38 = {height: 3, borderRadius: 2, marginTop: 6, overflow: "hidden"};
      value20.modelTrack = value38;
      const value39 = {height: "100%", borderRadius: 2};
      value20.modelFill = value39;
      const value40 = {borderRadius: 12, borderCurve: "continuous", borderWidth: null, padding: 12, marginTop: 8};
      const get_StyleSheet4 = imported3.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value40.borderWidth = get_hairlineWidth3;
      value20.sessionCard = value40;
      const value41 = {opacity: 0.6};
      value20.sessionCardGone = value41;
      const value42 = {flexDirection: "row", alignItems: "center", gap: 8};
      value20.sessionHead = value42;
      const value43 = {flex: 1, minWidth: 0, fontSize: 12};
      value20.sessionHeadText = value43;
      const value44 = {fontSize: 11};
      value20.sessionWhere = value44;
      const value45 = {fontSize: 13.5, fontWeight: "600"};
      value20.sessionTitle = value45;
      const value46 = {fontSize: 10.5};
      value20.sessionTime = value46;
      const value47 = {flexDirection: "row", alignItems: "center", gap: 10, marginTop: 8};
      value20.sessionBody = value47;
      const value48 = {alignItems: "center", justifyContent: "center"};
      value20.shareRing = value48;
      const value49 = {position: "absolute", fontSize: 8.5, fontWeight: "600"};
      value20.shareText = value49;
      const value50 = {flex: 1, minWidth: 0, fontSize: 11};
      value20.sessionStatLine = value50;
      const value51 = {fontSize: 12, fontWeight: "600"};
      value20.statValue = value51;
      const value52 = {fontSize: 11};
      value20.statLabel = value52;
      const value53 = {borderRadius: 6, paddingHorizontal: 7, paddingVertical: 3};
      value20.goneBadge = value53;
      const value54 = {fontSize: 10};
      value20.goneText = value54;
      const value55 = Reflect.apply(get_create, get_StyleSheet, [value20]);
      scope[17] = value55;
      return void 0;
    }, env);
  }

  // F16328 · kpiPerRow
  function make16328(env) {
    return H.capture(function kpiPerRow(arg1) {
      var r0, r1, r2, r3, r4;
      r4 = env;
      r3 = arg1;
      r2 = r4[9];
      if (!(r3 >= r2)) {
        r2 = r4[8];
        r2 = r3 >= r2;
        r0 = 2;
        if (r2) {
          r0 = 3;
        }
        return r0;
      }
      r0 = 6;
      return r0;
    }, env);
  }

  // F16329 · StatsKpiCard
  function make16329(env) {
    return H.capture(function StatsKpiCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r17 = H.scope(env);
            r6 = arg1;
            r21 = r7[0];
            r20 = r7[1];
            r8 = r20[9];
            r4 = void 0;
            r8 = Reflect.apply(r21, r4, [r8]);
            r8 = r8.c;
            r0 = 79;
            r8 = Reflect.apply(r8, r4, [r0]);
            r25 = r6.kpi;
            r14 = r6.composition;
            r10 = r6.compositionSessionTitle;
            r11 = r6.compositionAt;
            r6 = r20[10];
            r6 = Reflect.apply(r21, r4, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r4, []);
            r15 = r6.colors;
            r17[0] = r15;
            r6 = r20[11];
            r6 = Reflect.apply(r21, r4, [r6]);
            r6 = r6.useT;
            r12 = Reflect.apply(r6, r4, []);
            r17[1] = r12;
            r6 = r20[12];
            r6 = Reflect.apply(r21, r4, [r6]);
            r6 = r6.useWindowSize;
            r6 = Reflect.apply(r6, r4, []);
            r6 = r6.width;
            r5 = r7[9];
            r5 = r6 >= r5;
            r0 = 6;
            r2 = r0;
            if (r5) { block = 175; continue; }
            r5 = r7[8];
            r5 = r6 >= r5;
            r1 = 2;
            if (!r5) { block = 172; continue; }
            r1 = 3;
          case 172:
            r2 = r1;
          case 175:
            r17[2] = r2;
            r6 = r20[13];
            r6 = Reflect.apply(r21, r4, [r6]);
            r6 = r6.billedInputTokens;
            r9 = Reflect.apply(r6, r4, [r25]);
            r6 = r25.outputTokens;
            r19 = r9 + r6;
            r9 = r8[0];
            r6 = r25.cacheReadTokens;
            if (!(r9 === r6)) { block = 274; continue; }
            r9 = r8[1];
            r6 = r25.cacheWriteTokens;
            if (!(r9 === r6)) { block = 274; continue; }
            r9 = r8[2];
            r6 = r25.outputTokens;
            if (!(r9 === r6)) { block = 274; continue; }
            r9 = r8[3];
            r6 = r25.uncachedInputTokens;
            if (!(r9 === r6)) { block = 274; continue; }
            r9 = r8[4];
            block = 405; continue;
          case 274:
            r6 = r20[13];
            r6 = Reflect.apply(r21, r4, [r6]);
            r13 = r6.cacheHitPercent;
            r6 = {uncachedInputTokens: null, cacheReadTokens: null, cacheWriteTokens: null, outputTokens: null};
            r16 = r25.uncachedInputTokens;
            r6.uncachedInputTokens = r16;
            r16 = r25.cacheReadTokens;
            r6.cacheReadTokens = r16;
            r16 = r25.cacheWriteTokens;
            r6.cacheWriteTokens = r16;
            r16 = r25.outputTokens;
            r6.outputTokens = r16;
            r6 = Reflect.apply(r13, r4, [r6]);
            r13 = r25.cacheReadTokens;
            r1 = 0;
            r8[r1] = r13;
            r13 = r25.cacheWriteTokens;
            r1 = 1;
            r8[r1] = r13;
            r13 = r25.outputTokens;
            r1 = 2;
            r8[r1] = r13;
            r13 = r25.uncachedInputTokens;
            r1 = 3;
            r8[r1] = r13;
            r1 = 4;
            r8[r1] = r6;
            r9 = r6;
          case 405:
            r6 = r8[5];
            if (!(r6 === r11)) { block = 438; continue; }
            r6 = r8[6];
            if (!(r6 === r10)) { block = 438; continue; }
            r6 = r8[7];
            if (!(r6 === r12)) { block = 438; continue; }
            r13 = r8[8];
            block = 582; continue;
          case 438:
            r6 = "";
            r18 = r6;
            if (!r11) { block = 499; continue; }
            r1 = 0;
            r5 = r11 > r1;
            r18 = r6;
            if (!r5) { block = 499; continue; }
            r16 = r20[14];
            r16 = Reflect.apply(r21, r4, [r16]);
            r22 = r16.relativeTimeLabel;
            r16 = globalThis;
            r23 = H.globalValue("Date");
            r16 = r23.now;
            r16 = Reflect.apply(r16, r23, []);
            r18 = Reflect.apply(r22, r4, [r11, r16, r12]);
          case 499:
            if (!r18) { block = 554; continue; }
            if (r10) { block = 527; continue; }
            r22 = {time: null};
            r22.time = r18;
            r16 = "stats.composition.observed";
            r16 = Reflect.apply(r12, r4, [r16, r22]);
            block = 551; continue;
          case 527:
            r22 = {time: null, title: null};
            r22.time = r18;
            r22.title = r10;
            r18 = "stats.composition.observedFrom";
            r16 = Reflect.apply(r12, r4, [r18, r22]);
          case 551:
            r6 = r16;
          case 554:
            r1 = 5;
            r8[r1] = r11;
            r8[r0] = r10;
            r0 = 7;
            r8[r0] = r12;
            r0 = 8;
            r8[r0] = r6;
            r13 = r6;
          case 582:
            r6 = r8[9];
            if (!(r6 === r12)) { block = 596; continue; }
            r10 = r8[10];
            block = 622; continue;
          case 596:
            r6 = "stats.kpi.sessions";
            r6 = Reflect.apply(r12, r4, [r6]);
            r0 = 9;
            r8[r0] = r12;
            r0 = 10;
            r8[r0] = r6;
            r10 = r6;
          case 622:
            r11 = r8[11];
            r6 = r25.sessions;
            if (!(r11 === r6)) { block = 650; continue; }
            r6 = r8[12];
            if (!(r6 === r10)) { block = 650; continue; }
            r11 = r8[13];
            block = 723; continue;
          case 650:
            r6 = {key: "sessions", label: null, value: null, format: null};
            r6.label = r10;
            r16 = r25.sessions;
            r6.value = r16;
            r16 = r20[15];
            r16 = Reflect.apply(r21, r4, [r16]);
            r16 = r16.formatCount;
            r6.format = r16;
            r16 = r25.sessions;
            r0 = 11;
            r8[r0] = r16;
            r0 = 12;
            r8[r0] = r10;
            r0 = 13;
            r8[r0] = r6;
            r11 = r6;
          case 723:
            r6 = r8[14];
            if (!(r6 === r12)) { block = 737; continue; }
            r18 = r8[15];
            block = 763; continue;
          case 737:
            r6 = "stats.kpi.billed";
            r6 = Reflect.apply(r12, r4, [r6]);
            r0 = 14;
            r8[r0] = r12;
            r0 = 15;
            r8[r0] = r6;
            r18 = r6;
          case 763:
            r10 = r8[16];
            r6 = r25.cacheReadTokens;
            if (!(r10 === r6)) { block = 791; continue; }
            r6 = r8[17];
            if (!(r6 === r12)) { block = 791; continue; }
            r16 = r8[18];
            block = 867; continue;
          case 791:
            r10 = {tokens: null};
            r6 = r20[15];
            r6 = Reflect.apply(r21, r4, [r6]);
            r22 = r6.formatTokens;
            r6 = r25.cacheReadTokens;
            r6 = Reflect.apply(r22, r4, [r6]);
            r10.tokens = r6;
            r6 = "stats.kpi.billedSub";
            r6 = Reflect.apply(r12, r4, [r6, r10]);
            r10 = r25.cacheReadTokens;
            r0 = 16;
            r8[r0] = r10;
            r0 = 17;
            r8[r0] = r12;
            r0 = 18;
            r8[r0] = r6;
            r16 = r6;
          case 867:
            r6 = r8[19];
            if (!(r6 === r19)) { block = 897; continue; }
            r6 = r8[20];
            if (!(r6 === r18)) { block = 897; continue; }
            r6 = r8[21];
            if (!(r6 === r16)) { block = 897; continue; }
            r10 = r8[22];
            block = 969; continue;
          case 897:
            r6 = {key: "billed", label: null, value: null, format: null, sub: null};
            r6.label = r18;
            r6.value = r19;
            r22 = r20[15];
            r22 = Reflect.apply(r21, r4, [r22]);
            r22 = r22.formatTokens;
            r6.format = r22;
            r6.sub = r16;
            r0 = 19;
            r8[r0] = r19;
            r0 = 20;
            r8[r0] = r18;
            r0 = 21;
            r8[r0] = r16;
            r0 = 22;
            r8[r0] = r6;
            r10 = r6;
          case 969:
            r6 = r8[23];
            if (!(r6 === r12)) { block = 983; continue; }
            r16 = r8[24];
            block = 1009; continue;
          case 983:
            r6 = "stats.kpi.turns";
            r6 = Reflect.apply(r12, r4, [r6]);
            r0 = 23;
            r8[r0] = r12;
            r0 = 24;
            r8[r0] = r6;
            r16 = r6;
          case 1009:
            r19 = r25.turns;
            r18 = r8[25];
            r6 = r25.steps;
            if (!(r18 === r6)) { block = 1043; continue; }
            r6 = r8[26];
            if (!(r6 === r12)) { block = 1043; continue; }
            r18 = r8[27];
            block = 1119; continue;
          case 1043:
            r22 = {count: null};
            r6 = r20[15];
            r6 = Reflect.apply(r21, r4, [r6]);
            r23 = r6.formatCount;
            r6 = r25.steps;
            r6 = Reflect.apply(r23, r4, [r6]);
            r22.count = r6;
            r6 = "stats.kpi.stepsSub";
            r6 = Reflect.apply(r12, r4, [r6, r22]);
            r22 = r25.steps;
            r0 = 25;
            r8[r0] = r22;
            r0 = 26;
            r8[r0] = r12;
            r0 = 27;
            r8[r0] = r6;
            r18 = r6;
          case 1119:
            r22 = r8[28];
            r6 = r25.turns;
            if (!(r22 === r6)) { block = 1155; continue; }
            r6 = r8[29];
            if (!(r6 === r18)) { block = 1155; continue; }
            r6 = r8[30];
            if (!(r6 === r16)) { block = 1155; continue; }
            r22 = r8[31];
            block = 1233; continue;
          case 1155:
            r6 = {key: "turns", label: null, value: null, format: null, sub: null};
            r6.label = r16;
            r6.value = r19;
            r19 = r20[15];
            r19 = Reflect.apply(r21, r4, [r19]);
            r19 = r19.formatCount;
            r6.format = r19;
            r6.sub = r18;
            r19 = r25.turns;
            r0 = 28;
            r8[r0] = r19;
            r0 = 29;
            r8[r0] = r18;
            r0 = 30;
            r8[r0] = r16;
            r0 = 31;
            r8[r0] = r6;
            r22 = r6;
          case 1233:
            r6 = r8[32];
            if (!(r6 === r9)) { block = 1255; continue; }
            r6 = r8[33];
            if (!(r6 === r12)) { block = 1255; continue; }
            r19 = r8[34];
            block = 1347; continue;
          case 1255:
            r5 = null;
            if (r9 === r5) { block = 1319; continue; }
            r16 = {key: "hit", label: null, value: null, format: null, sub: null};
            r6 = "stats.kpi.hit";
            r6 = Reflect.apply(r12, r4, [r6]);
            r16.label = r6;
            r16.value = r9;
            r6 = r7[10];
            r16.format = r6;
            r6 = "stats.kpi.hitSub";
            r6 = Reflect.apply(r12, r4, [r6]);
            r16.sub = r6;
            r6 = [];
            r6[0] = r16;
            block = 1323; continue;
          case 1319:
            r6 = [];
          case 1323:
            r0 = 32;
            r8[r0] = r9;
            r0 = 33;
            r8[r0] = r12;
            r0 = 34;
            r8[r0] = r6;
            r19 = r6;
          case 1347:
            r6 = r8[35];
            if (!(r6 === r12)) { block = 1361; continue; }
            r16 = r8[36];
            block = 1387; continue;
          case 1361:
            r6 = "stats.kpi.active";
            r6 = Reflect.apply(r12, r4, [r6]);
            r0 = 35;
            r8[r0] = r12;
            r0 = 36;
            r8[r0] = r6;
            r16 = r6;
          case 1387:
            r6 = r25.activeMs;
            r0 = 1000;
            r1 = r6 / r0;
            r6 = r8[37];
            if (!(r6 === r12)) { block = 1417; continue; }
            r9 = r8[38];
            block = 1439; continue;
          case 1417:
            r6 = make26849(r17);
            r0 = 37;
            r8[r0] = r12;
            r0 = 38;
            r8[r0] = r6;
            r9 = r6;
          case 1439:
            r6 = r8[39];
            if (!(r6 === r16)) { block = 1469; continue; }
            r6 = r8[40];
            if (!(r6 === r1)) { block = 1469; continue; }
            r6 = r8[41];
            if (!(r6 === r9)) { block = 1469; continue; }
            r18 = r8[42];
            block = 1522; continue;
          case 1469:
            r6 = {key: "active", label: null, value: null, format: null};
            r6.label = r16;
            r6.value = r1;
            r6.format = r9;
            r0 = 39;
            r8[r0] = r16;
            r0 = 40;
            r8[r0] = r1;
            r0 = 41;
            r8[r0] = r9;
            r0 = 42;
            r8[r0] = r6;
            r18 = r6;
          case 1522:
            r6 = r8[43];
            if (!(r6 === r12)) { block = 1536; continue; }
            r24 = r8[44];
            block = 1562; continue;
          case 1536:
            r6 = "stats.kpi.days";
            r6 = Reflect.apply(r12, r4, [r6]);
            r0 = 43;
            r8[r0] = r12;
            r0 = 44;
            r8[r0] = r6;
            r24 = r6;
          case 1562:
            r26 = r25.days;
            r6 = r8[45];
            if (!(r6 === r12)) { block = 1586; continue; }
            r23 = r8[46];
            r9 = r8[47];
            block = 1627; continue;
          case 1586:
            r6 = make26850(r17);
            r16 = "stats.kpi.daysSubHint";
            r16 = Reflect.apply(r12, r4, [r16]);
            r0 = 45;
            r8[r0] = r12;
            r0 = 46;
            r8[r0] = r6;
            r0 = 47;
            r8[r0] = r16;
            r9 = r16;
            r23 = r6;
          case 1627:
            r16 = r8[48];
            r6 = r25.days;
            if (!(r16 === r6)) { block = 1671; continue; }
            r6 = r8[49];
            if (!(r6 === r24)) { block = 1671; continue; }
            r6 = r8[50];
            if (!(r6 === r23)) { block = 1671; continue; }
            r6 = r8[51];
            if (!(r6 === r9)) { block = 1671; continue; }
            r16 = r8[52];
            block = 1741; continue;
          case 1671:
            r6 = {key: "days", label: null, value: null, format: null, sub: null};
            r6.label = r24;
            r6.value = r26;
            r6.format = r23;
            r6.sub = r9;
            r25 = r25.days;
            r0 = 48;
            r8[r0] = r25;
            r0 = 49;
            r8[r0] = r24;
            r0 = 50;
            r8[r0] = r23;
            r0 = 51;
            r8[r0] = r9;
            r0 = 52;
            r8[r0] = r6;
            r16 = r6;
          case 1741:
            r6 = r8[53];
            if (!(r6 === r22)) { block = 1795; continue; }
            r6 = r8[54];
            if (!(r6 === r19)) { block = 1795; continue; }
            r6 = r8[55];
            if (!(r6 === r18)) { block = 1795; continue; }
            r6 = r8[56];
            if (!(r6 === r16)) { block = 1795; continue; }
            r6 = r8[57];
            if (!(r6 === r11)) { block = 1795; continue; }
            r6 = r8[58];
            if (!(r6 === r10)) { block = 1795; continue; }
            r9 = r8[59];
            block = 1893; continue;
          case 1795:
            r6 = [];
            r6[0] = r11;
            r6[1] = r10;
            r6[2] = r22;
            r34 = 3;
            r36 = r6;
            r35 = r19;
            r1 = H.append(r36, r35, r34);
            H.own(r6, r1, r18, true);
            r0 = 1;
            r0 = r1 + r0;
            H.own(r6, r0, r16, true);
            r0 = 53;
            r8[r0] = r22;
            r0 = 54;
            r8[r0] = r19;
            r0 = 55;
            r8[r0] = r18;
            r0 = 56;
            r8[r0] = r16;
            r0 = 57;
            r8[r0] = r11;
            r0 = 58;
            r8[r0] = r10;
            r0 = 59;
            r8[r0] = r6;
            r9 = r6;
          case 1893:
            r6 = r8[60];
            if (!(r6 === r9)) { block = 1941; continue; }
            r10 = r8[61];
            r6 = r15.text;
            if (!(r10 === r6)) { block = 1941; continue; }
            r10 = r8[62];
            r6 = r15.textMuted;
            if (!(r10 === r6)) { block = 1941; continue; }
            r6 = r8[63];
            if (!(r6 === r2)) { block = 1941; continue; }
            r11 = r8[64];
            block = 2052; continue;
          case 1941:
            r6 = r7[7];
            r16 = r6.jsx;
            r6 = r7[2];
            r10 = r6.View;
            r6 = {style: null, children: null};
            r18 = r7[17];
            r18 = r18.kpiGrid;
            r6.style = r18;
            r18 = r9.map;
            r17 = make26851(r17);
            r17 = Reflect.apply(r18, r9, [r17]);
            r6.children = r17;
            r6 = Reflect.apply(r16, r4, [r10, r6]);
            r0 = 60;
            r8[r0] = r9;
            r9 = r15.text;
            r0 = 61;
            r8[r0] = r9;
            r9 = r15.textMuted;
            r0 = 62;
            r8[r0] = r9;
            r0 = 63;
            r8[r0] = r2;
            r0 = 64;
            r8[r0] = r6;
            r11 = r6;
          case 2052:
            r9 = r8[65];
            r6 = r15.border;
            if (!(r9 === r6)) { block = 2084; continue; }
            r9 = r8[66];
            r6 = r15.cardBg;
            if (!(r9 === r6)) { block = 2084; continue; }
            r10 = r8[67];
            block = 2163; continue;
          case 2084:
            r6 = r7[17];
            r9 = r6.card;
            r6 = [];
            r6[0] = r9;
            r9 = {backgroundColor: null, borderColor: null};
            r16 = r15.cardBg;
            r9.backgroundColor = r16;
            r16 = r15.border;
            r9.borderColor = r16;
            r6[1] = r9;
            r9 = r15.border;
            r0 = 65;
            r8[r0] = r9;
            r9 = r15.cardBg;
            r0 = 66;
            r8[r0] = r9;
            r0 = 67;
            r8[r0] = r6;
            r10 = r6;
          case 2163:
            r9 = r8[68];
            r6 = r15.border;
            if (!(r9 === r6)) { block = 2235; continue; }
            r9 = r8[69];
            r6 = r15.text;
            if (!(r9 === r6)) { block = 2235; continue; }
            r9 = r8[70];
            r6 = r15.textMuted;
            if (!(r9 === r6)) { block = 2235; continue; }
            r6 = r8[71];
            if (!(r6 === r14)) { block = 2235; continue; }
            r6 = r8[72];
            if (!(r6 === r13)) { block = 2235; continue; }
            r6 = r8[73];
            if (!(r6 === r12)) { block = 2235; continue; }
            r9 = r8[74];
            block = 2629; continue;
          case 2235:
            r6 = null;
            if (!r14) { block = 2562; continue; }
            r22 = r7[7];
            r18 = r22.jsxs;
            r19 = r7[2];
            r17 = r19.View;
            r16 = {style: null, children: null};
            r30 = r7[17];
            r24 = r30.compositionBlock;
            r23 = [];
            r23[0] = r24;
            r24 = {borderTopColor: null};
            r25 = r15.border;
            r24.borderTopColor = r25;
            r23[1] = r24;
            r16.style = r23;
            r24 = r22.jsxs;
            r23 = r19.View;
            r19 = {style: null, children: null};
            r25 = r30.compositionHead;
            r19.style = r25;
            r29 = r22.jsx;
            r27 = r7[6];
            r28 = r27.default;
            r25 = {style: null, children: null};
            r32 = r30.compositionTitle;
            r31 = [];
            r31[0] = r32;
            r32 = {color: null};
            r33 = r15.text;
            r32.color = r33;
            r31[1] = r32;
            r25.style = r31;
            r31 = "stats.composition.title";
            r31 = Reflect.apply(r12, r4, [r31]);
            r25.children = r31;
            r28 = Reflect.apply(r29, r4, [r28, r25]);
            r25 = [];
            r25[0] = r28;
            r26 = null;
            if (!r13) { block = 2490; continue; }
            r29 = r22.jsx;
            r28 = r27.default;
            r27 = {style: null, numberOfLines: 1, children: null};
            r31 = r30.compositionSource;
            r30 = [];
            r30[0] = r31;
            r31 = {color: null};
            r32 = r15.textMuted;
            r31.color = r32;
            r30[1] = r31;
            r27.style = r30;
            r27.children = r13;
            r26 = Reflect.apply(r29, r4, [r28, r27]);
          case 2490:
            r25[1] = r26;
            r19.children = r25;
            r23 = Reflect.apply(r24, r4, [r23, r19]);
            r19 = [];
            r19[0] = r23;
            r22 = r22.jsx;
            r20 = r20[17];
            r20 = Reflect.apply(r21, r4, [r20]);
            r21 = r20.StatsCompositionSection;
            r20 = {composition: null};
            r20.composition = r14;
            r20 = Reflect.apply(r22, r4, [r21, r20]);
            r19[1] = r20;
            r16.children = r19;
            r6 = Reflect.apply(r18, r4, [r17, r16]);
          case 2562:
            r16 = r15.border;
            r0 = 68;
            r8[r0] = r16;
            r16 = r15.text;
            r0 = 69;
            r8[r0] = r16;
            r15 = r15.textMuted;
            r0 = 70;
            r8[r0] = r15;
            r0 = 71;
            r8[r0] = r14;
            r0 = 72;
            r8[r0] = r13;
            r0 = 73;
            r8[r0] = r12;
            r0 = 74;
            r8[r0] = r6;
            r9 = r6;
          case 2629:
            r6 = r8[75];
            if (!(r6 === r11)) { block = 2659; continue; }
            r6 = r8[76];
            if (!(r6 === r10)) { block = 2659; continue; }
            r6 = r8[77];
            if (!(r6 === r9)) { block = 2659; continue; }
            r6 = r8[78];
            block = 2740; continue;
          case 2659:
            r12 = r7[7];
            r13 = r12.jsxs;
            r7 = r7[2];
            r12 = r7.View;
            r7 = {style: null, children: null};
            r7.style = r10;
            r14 = [];
            r14[0] = r11;
            r14[1] = r9;
            r7.children = r14;
            r7 = Reflect.apply(r13, r4, [r12, r7]);
            r0 = 75;
            r8[r0] = r11;
            r0 = 76;
            r8[r0] = r10;
            r0 = 77;
            r8[r0] = r9;
            r0 = 78;
            r8[r0] = r7;
            r6 = r7;
          case 2740:
            return r6;
        }
      }
    }, env);
  }

  // F16330 · _temp
  function make16330(env) {
    return H.capture(function _temp(arg1) {
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const value = Reflect.apply(get_round, global_Math, [arg1]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, "%"]);
    }, env);
  }

  // F16331 · StatsModelCard
  function make16331(env) {
    return H.capture(function StatsModelCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r7 = arg1;
            r6 = r3[0];
            r5 = r3[1];
            r4 = r5[9];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 25;
            r4 = Reflect.apply(r4, r1, [r0]);
            r11 = r7.models;
            r8 = r7.vendors;
            r2[0] = r8;
            r7 = r5[10];
            r7 = Reflect.apply(r6, r1, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r1, []);
            r12 = r7.colors;
            r2[1] = r12;
            r5 = r5[11];
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.useT;
            r10 = Reflect.apply(r5, r1, []);
            r2[2] = r10;
            if (!r11) { block = 798; continue; }
            r5 = r11.length;
            r0 = 0;
            if (r5 === r0) { block = 798; continue; }
            r6 = r11.reduce;
            r5 = r3[11];
            r9 = Reflect.apply(r6, r11, [r5, r0]);
            r2[3] = r9;
            r6 = r4[0];
            r5 = r12.border;
            if (!(r6 === r5)) { block = 178; continue; }
            r6 = r4[1];
            r5 = r12.cardBg;
            if (!(r6 === r5)) { block = 178; continue; }
            r7 = r4[2];
            block = 254; continue;
          case 178:
            r5 = r3[17];
            r6 = r5.card;
            r5 = [];
            r5[0] = r6;
            r6 = {backgroundColor: null, borderColor: null};
            r13 = r12.cardBg;
            r6.backgroundColor = r13;
            r13 = r12.border;
            r6.borderColor = r13;
            r5[1] = r6;
            r6 = r12.border;
            r4[r0] = r6;
            r6 = r12.cardBg;
            r0 = 1;
            r4[r0] = r6;
            r0 = 2;
            r4[r0] = r5;
            r7 = r5;
          case 254:
            r6 = r4[3];
            r5 = r12.text;
            if (!(r6 === r5)) { block = 273; continue; }
            r14 = r4[4];
            block = 332; continue;
          case 273:
            r5 = r3[17];
            r6 = r5.compositionTitle;
            r5 = [];
            r5[0] = r6;
            r6 = {color: null};
            r13 = r12.text;
            r6.color = r13;
            r5[1] = r6;
            r6 = r12.text;
            r0 = 3;
            r4[r0] = r6;
            r0 = 4;
            r4[r0] = r5;
            r14 = r5;
          case 332:
            r5 = r4[5];
            if (!(r5 === r10)) { block = 346; continue; }
            r13 = r4[6];
            block = 372; continue;
          case 346:
            r5 = "stats.models.title";
            r5 = Reflect.apply(r10, r1, [r5]);
            r0 = 5;
            r4[r0] = r10;
            r0 = 6;
            r4[r0] = r5;
            r13 = r5;
          case 372:
            r5 = r4[7];
            if (!(r5 === r14)) { block = 394; continue; }
            r5 = r4[8];
            if (!(r5 === r13)) { block = 394; continue; }
            r6 = r4[9];
            block = 500; continue;
          case 394:
            r17 = r3[7];
            r16 = r17.jsx;
            r5 = r3[2];
            r15 = r5.View;
            r5 = {style: null, children: null};
            r18 = r3[17];
            r18 = r18.cardHead;
            r5.style = r18;
            r19 = r17.jsx;
            r17 = r3[6];
            r18 = r17.default;
            r17 = {style: null, children: null};
            r17.style = r14;
            r17.children = r13;
            r17 = Reflect.apply(r19, r1, [r18, r17]);
            r5.children = r17;
            r5 = Reflect.apply(r16, r1, [r15, r5]);
            r0 = 7;
            r4[r0] = r14;
            r0 = 8;
            r4[r0] = r13;
            r0 = 9;
            r4[r0] = r5;
            r6 = r5;
          case 500:
            r5 = r4[10];
            if (!(r5 === r12)) { block = 549; continue; }
            r5 = r4[11];
            if (!(r5 === r11)) { block = 549; continue; }
            r5 = r4[12];
            if (!(r5 === r10)) { block = 549; continue; }
            r5 = r4[13];
            if (!(r5 === r9)) { block = 549; continue; }
            r5 = r4[14];
            if (!(r5 === r8)) { block = 549; continue; }
            r5 = r4[15];
            block = 685; continue;
          case 549:
            r13 = r4[16];
            if (!(r13 === r12)) { block = 587; continue; }
            r13 = r4[17];
            if (!(r13 === r10)) { block = 587; continue; }
            r13 = r4[18];
            if (!(r13 === r9)) { block = 587; continue; }
            r13 = r4[19];
            if (!(r13 === r8)) { block = 587; continue; }
            r13 = r4[20];
            block = 630; continue;
          case 587:
            r2 = make26852(r2);
            r0 = 16;
            r4[r0] = r12;
            r0 = 17;
            r4[r0] = r10;
            r0 = 18;
            r4[r0] = r9;
            r0 = 19;
            r4[r0] = r8;
            r0 = 20;
            r4[r0] = r2;
            r13 = r2;
          case 630:
            r2 = r11.map;
            r2 = Reflect.apply(r2, r11, [r13]);
            r0 = 10;
            r4[r0] = r12;
            r0 = 11;
            r4[r0] = r11;
            r0 = 12;
            r4[r0] = r10;
            r0 = 13;
            r4[r0] = r9;
            r0 = 14;
            r4[r0] = r8;
            r0 = 15;
            r4[r0] = r2;
            r5 = r2;
          case 685:
            r2 = r4[21];
            if (!(r2 === r7)) { block = 715; continue; }
            r2 = r4[22];
            if (!(r2 === r6)) { block = 715; continue; }
            r2 = r4[23];
            if (!(r2 === r5)) { block = 715; continue; }
            r2 = r4[24];
            block = 796; continue;
          case 715:
            r8 = r3[7];
            r9 = r8.jsxs;
            r3 = r3[2];
            r8 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r7;
            r10 = [];
            r10[0] = r6;
            r10[1] = r5;
            r3.children = r10;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 21;
            r4[r0] = r7;
            r0 = 22;
            r4[r0] = r6;
            r0 = 23;
            r4[r0] = r5;
            r0 = 24;
            r4[r0] = r3;
            r2 = r3;
          case 796:
            return r2;
          case 798:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F16332 · _temp2
  function make16332(env) {
    return H.capture(function _temp2(arg1, arg2) {
      const get_billedTokens = arg2.billedTokens;
      return arg1 + get_billedTokens;
    }, env);
  }

  // F16333 · StatsSessionRow
  function make16333(env) {
    return H.capture(function StatsSessionRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r6 = arg1;
            r25 = r7[0];
            r15 = r7[1];
            r8 = r15[9];
            r2 = void 0;
            r8 = Reflect.apply(r25, r2, [r8]);
            r8 = r8.c;
            r0 = 118;
            r8 = Reflect.apply(r8, r2, [r0]);
            r19 = r6.session;
            r12 = r6.deviceName;
            r6 = r6.totalBilled;
            r0 = 0;
            r14 = 0;
            if (r6 === r2) { block = 66; continue; }
            r14 = r6;
          case 66:
            r6 = r15[10];
            r6 = Reflect.apply(r25, r2, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r2, []);
            r18 = r6.colors;
            r6 = r15[11];
            r6 = Reflect.apply(r25, r2, [r6]);
            r6 = r6.useT;
            r10 = Reflect.apply(r6, r2, []);
            r6 = r19.gone;
            r4 = r14 > r0;
            r26 = 0;
            if (!r4) { block = 154; continue; }
            r9 = globalThis;
            r13 = H.globalValue("Math");
            r11 = r13.min;
            r9 = r19.billedTokens;
            r9 = r9 / r14;
            r1 = 1;
            r26 = Reflect.apply(r11, r13, [r1, r9]);
          case 154:
            r9 = r8[0];
            if (!(r9 === r12)) { block = 182; continue; }
            r11 = r8[1];
            r9 = r19.workspaceName;
            if (!(r11 === r9)) { block = 182; continue; }
            r11 = r8[2];
            block = 241; continue;
          case 182:
            r9 = r19.workspaceName;
            r14 = [];
            r14[0] = r9;
            r14[1] = r12;
            r13 = r14.filter;
            r9 = r7[16];
            r9 = Reflect.apply(r13, r14, [r9]);
            r8[r0] = r12;
            r12 = r19.workspaceName;
            r1 = 1;
            r8[r1] = r12;
            r1 = 2;
            r8[r1] = r9;
            r11 = r9;
          case 241:
            r3 = true;
            r4 = r6 === r3;
            r9 = r11.join;
            r6 = " · ";
            r22 = Reflect.apply(r9, r11, [r6]);
            r6 = r8[3];
            if (!(r6 === r4)) { block = 357; continue; }
            r9 = r8[4];
            r6 = r19.billedTokens;
            if (!(r9 === r6)) { block = 357; continue; }
            r9 = r8[5];
            r6 = r19.cwd;
            if (!(r9 === r6)) { block = 357; continue; }
            r9 = r8[6];
            r6 = r19.lastAt;
            if (!(r9 === r6)) { block = 357; continue; }
            r9 = r8[7];
            r6 = r19.title;
            if (!(r9 === r6)) { block = 357; continue; }
            r6 = r8[8];
            if (!(r6 === r10)) { block = 357; continue; }
            r14 = r8[9];
            r21 = r8[10];
            r12 = r8[11];
            r11 = r8[12];
            r20 = r8[13];
            block = 661; continue;
          case 357:
            r16 = r19.title;
            if (r16) { block = 391; continue; }
            r6 = r15[18];
            r6 = Reflect.apply(r25, r2, [r6]);
            r9 = r6.lastPathSegment;
            r6 = r19.cwd;
            r16 = Reflect.apply(r9, r2, [r6]);
          case 391:
            if (r16) { block = 403; continue; }
            r6 = "stats.sessions.untitled";
            r16 = Reflect.apply(r10, r2, [r6]);
          case 403:
            r6 = r19.lastAt;
            r5 = r6 > r0;
            r9 = "—";
            if (!r5) { block = 465; continue; }
            r6 = r15[14];
            r6 = Reflect.apply(r25, r2, [r6]);
            r17 = r6.relativeTimeLabel;
            r13 = r19.lastAt;
            r6 = globalThis;
            r23 = H.globalValue("Date");
            r6 = r23.now;
            r6 = Reflect.apply(r6, r23, []);
            r9 = Reflect.apply(r17, r2, [r13, r6, r10]);
          case 465:
            r6 = r7[2];
            r6 = r6.View;
            r23 = {title: null, tokens: null, lastSeen: null};
            r23.title = r16;
            r13 = r15[15];
            r13 = Reflect.apply(r25, r2, [r13]);
            r17 = r13.formatTokens;
            r13 = r19.billedTokens;
            r13 = Reflect.apply(r17, r2, [r13]);
            r23.tokens = r13;
            r23.lastSeen = r9;
            if (r4) { block = 537; continue; }
            r13 = "stats.sessions.a11y";
            r13 = Reflect.apply(r10, r2, [r13, r23]);
            block = 547; continue;
          case 537:
            r17 = "stats.sessions.a11yGone";
            r13 = Reflect.apply(r10, r2, [r17, r23]);
          case 547:
            r0 = 3;
            r8[r0] = r4;
            r17 = r19.billedTokens;
            r0 = 4;
            r8[r0] = r17;
            r17 = r19.cwd;
            r0 = 5;
            r8[r0] = r17;
            r17 = r19.lastAt;
            r0 = 6;
            r8[r0] = r17;
            r17 = r19.title;
            r0 = 7;
            r8[r0] = r17;
            r0 = 8;
            r8[r0] = r10;
            r0 = 9;
            r8[r0] = r6;
            r0 = 10;
            r8[r0] = r9;
            r0 = 11;
            r8[r0] = r3;
            r0 = 12;
            r8[r0] = r13;
            r0 = 13;
            r8[r0] = r16;
            r11 = r13;
            r20 = r16;
            r12 = true;
            r21 = r9;
            r14 = r6;
          case 661:
            r9 = r8[14];
            r6 = r18.border;
            if (!(r9 === r6)) { block = 694; continue; }
            r9 = r8[15];
            r6 = r18.sunkenBg;
            if (!(r9 === r6)) { block = 694; continue; }
            r17 = r8[16];
            block = 754; continue;
          case 694:
            r6 = {backgroundColor: null, borderColor: null};
            r9 = r18.sunkenBg;
            r6.backgroundColor = r9;
            r9 = r18.border;
            r6.borderColor = r9;
            r9 = r18.border;
            r0 = 14;
            r8[r0] = r9;
            r9 = r18.sunkenBg;
            r0 = 15;
            r8[r0] = r9;
            r0 = 16;
            r8[r0] = r6;
            r17 = r6;
          case 754:
            r16 = null;
            if (!r4) { block = 769; continue; }
            r9 = r7[17];
            r16 = r9.sessionCardGone;
          case 769:
            r9 = r8[17];
            if (!(r9 === r17)) { block = 791; continue; }
            r9 = r8[18];
            if (!(r9 === r16)) { block = 791; continue; }
            r9 = r8[19];
            block = 841; continue;
          case 791:
            r13 = r7[17];
            r23 = r13.sessionCard;
            r13 = [];
            r13[0] = r23;
            r13[1] = r17;
            r13[2] = r16;
            r0 = 17;
            r8[r0] = r17;
            r0 = 18;
            r8[r0] = r16;
            r0 = 19;
            r8[r0] = r13;
            r9 = r13;
          case 841:
            r16 = r8[20];
            r13 = r18.textMuted;
            if (!(r16 === r13)) { block = 860; continue; }
            r17 = r8[21];
            block = 919; continue;
          case 860:
            r13 = r7[17];
            r16 = r13.sessionWhere;
            r13 = [];
            r13[0] = r16;
            r16 = {color: null};
            r23 = r18.textMuted;
            r16.color = r23;
            r13[1] = r16;
            r16 = r18.textMuted;
            r0 = 20;
            r8[r0] = r16;
            r0 = 21;
            r8[r0] = r13;
            r17 = r13;
          case 919:
            r13 = r8[22];
            if (!(r13 === r10)) { block = 941; continue; }
            r13 = r8[23];
            if (!(r13 === r22)) { block = 941; continue; }
            r16 = r8[24];
            block = 980; continue;
          case 941:
            r13 = r22;
            if (r13) { block = 956; continue; }
            r23 = "stats.sessions.ungrouped";
            r13 = Reflect.apply(r10, r2, [r23]);
          case 956:
            r0 = 22;
            r8[r0] = r10;
            r0 = 23;
            r8[r0] = r22;
            r0 = 24;
            r8[r0] = r13;
            r16 = r13;
          case 980:
            r13 = r8[25];
            if (!(r13 === r17)) { block = 1002; continue; }
            r13 = r8[26];
            if (!(r13 === r16)) { block = 1002; continue; }
            r22 = r8[27];
            block = 1064; continue;
          case 1002:
            r13 = r7[7];
            r24 = r13.jsx;
            r13 = r7[6];
            r23 = r13.default;
            r13 = {style: null, children: null};
            r13.style = r17;
            r13.children = r16;
            r13 = Reflect.apply(r24, r2, [r23, r13]);
            r0 = 25;
            r8[r0] = r17;
            r0 = 26;
            r8[r0] = r16;
            r0 = 27;
            r8[r0] = r13;
            r22 = r13;
          case 1064:
            r16 = r8[28];
            r13 = r18.textMuted;
            if (!(r16 === r13)) { block = 1083; continue; }
            r17 = r8[29];
            block = 1180; continue;
          case 1083:
            r13 = r7[7];
            r23 = r13.jsx;
            r13 = r7[6];
            r16 = r13.default;
            r13 = {style: null, children: " · "};
            r24 = r7[17];
            r27 = r24.sessionWhere;
            r24 = [];
            r24[0] = r27;
            r27 = {color: null};
            r28 = r18.textMuted;
            r27.color = r28;
            r24[1] = r27;
            r13.style = r24;
            r13 = Reflect.apply(r23, r2, [r16, r13]);
            r16 = r18.textMuted;
            r0 = 28;
            r8[r0] = r16;
            r0 = 29;
            r8[r0] = r13;
            r17 = r13;
          case 1180:
            r16 = r8[30];
            r13 = r18.text;
            if (!(r16 === r13)) { block = 1199; continue; }
            r23 = r8[31];
            block = 1258; continue;
          case 1199:
            r13 = r7[17];
            r16 = r13.sessionTitle;
            r13 = [];
            r13[0] = r16;
            r16 = {color: null};
            r24 = r18.text;
            r16.color = r24;
            r13[1] = r16;
            r16 = r18.text;
            r0 = 30;
            r8[r0] = r16;
            r0 = 31;
            r8[r0] = r13;
            r23 = r13;
          case 1258:
            r13 = r8[32];
            if (!(r13 === r23)) { block = 1280; continue; }
            r13 = r8[33];
            if (!(r13 === r20)) { block = 1280; continue; }
            r16 = r8[34];
            block = 1342; continue;
          case 1280:
            r13 = r7[7];
            r27 = r13.jsx;
            r13 = r7[6];
            r24 = r13.default;
            r13 = {style: null, children: null};
            r13.style = r23;
            r13.children = r20;
            r13 = Reflect.apply(r27, r2, [r24, r13]);
            r0 = 32;
            r8[r0] = r23;
            r0 = 33;
            r8[r0] = r20;
            r0 = 34;
            r8[r0] = r13;
            r16 = r13;
          case 1342:
            r13 = r8[35];
            if (!(r13 === r22)) { block = 1372; continue; }
            r13 = r8[36];
            if (!(r13 === r17)) { block = 1372; continue; }
            r13 = r8[37];
            if (!(r13 === r16)) { block = 1372; continue; }
            r20 = r8[38];
            block = 1471; continue;
          case 1372:
            r13 = r7[7];
            r24 = r13.jsxs;
            r13 = r7[6];
            r23 = r13.default;
            r13 = {style: null, numberOfLines: 1, children: null};
            r27 = r7[17];
            r27 = r27.sessionHeadText;
            r13.style = r27;
            r27 = [];
            r27[0] = r22;
            r27[1] = r17;
            r27[2] = r16;
            r13.children = r27;
            r13 = Reflect.apply(r24, r2, [r23, r13]);
            r0 = 35;
            r8[r0] = r22;
            r0 = 36;
            r8[r0] = r17;
            r0 = 37;
            r8[r0] = r16;
            r0 = 38;
            r8[r0] = r13;
            r20 = r13;
          case 1471:
            r16 = r8[39];
            r13 = r18.textMuted;
            if (!(r16 === r13)) { block = 1490; continue; }
            r16 = r8[40];
            block = 1549; continue;
          case 1490:
            r13 = r7[17];
            r17 = r13.sessionTime;
            r13 = [];
            r13[0] = r17;
            r17 = {color: null};
            r22 = r18.textMuted;
            r17.color = r22;
            r13[1] = r17;
            r17 = r18.textMuted;
            r0 = 39;
            r8[r0] = r17;
            r0 = 40;
            r8[r0] = r13;
            r16 = r13;
          case 1549:
            r13 = r8[41];
            if (!(r13 === r21)) { block = 1571; continue; }
            r13 = r8[42];
            if (!(r13 === r16)) { block = 1571; continue; }
            r17 = r8[43];
            block = 1637; continue;
          case 1571:
            r13 = r7[7];
            r23 = r13.jsx;
            r13 = r7[6];
            r22 = r13.default;
            r13 = {style: null, numberOfLines: 1, children: null};
            r13.style = r16;
            r13.children = r21;
            r13 = Reflect.apply(r23, r2, [r22, r13]);
            r0 = 41;
            r8[r0] = r21;
            r0 = 42;
            r8[r0] = r16;
            r0 = 43;
            r8[r0] = r13;
            r17 = r13;
          case 1637:
            r13 = r8[44];
            if (!(r13 === r20)) { block = 1659; continue; }
            r13 = r8[45];
            if (!(r13 === r17)) { block = 1659; continue; }
            r13 = r8[46];
            block = 1743; continue;
          case 1659:
            r16 = r7[7];
            r22 = r16.jsxs;
            r16 = r7[2];
            r21 = r16.View;
            r16 = {style: null, children: null};
            r23 = r7[17];
            r23 = r23.sessionHead;
            r16.style = r23;
            r23 = [];
            r23[0] = r20;
            r23[1] = r17;
            r16.children = r23;
            r16 = Reflect.apply(r22, r2, [r21, r16]);
            r0 = 44;
            r8[r0] = r20;
            r0 = 45;
            r8[r0] = r17;
            r0 = 46;
            r8[r0] = r16;
            r13 = r16;
          case 1743:
            r20 = r8[47];
            r16 = globalThis;
            r22 = H.globalValue("Symbol");
            r21 = r22.for;
            r17 = "react.memo_cache_sentinel";
            r17 = Reflect.apply(r21, r22, [r17]);
            if (r20 === r17) { block = 1779; continue; }
            r24 = r8[47];
            block = 1829; continue;
          case 1779:
            r17 = r7[17];
            r20 = r17.shareRing;
            r17 = [];
            r17[0] = r20;
            r20 = {width: null, height: null};
            r3 = r7[12];
            r20.width = r3;
            r20.height = r3;
            r17[1] = r20;
            r0 = 47;
            r8[r0] = r17;
            r24 = r17;
          case 1829:
            r20 = r8[48];
            r17 = r18.border;
            if (!(r20 === r17)) { block = 1848; continue; }
            r22 = r8[49];
            block = 1930; continue;
          case 1848:
            r17 = r7[7];
            r21 = r17.jsx;
            r17 = r7[3];
            r20 = r17.Circle;
            r17 = {cx: 14, cy: 14, r: null, stroke: null, strokeWidth: null, fill: "none"};
            r3 = r7[14];
            r17.r = r3;
            r23 = r18.border;
            r17.stroke = r23;
            r3 = r7[13];
            r17.strokeWidth = r3;
            r17 = Reflect.apply(r21, r2, [r20, r17]);
            r20 = r18.border;
            r0 = 48;
            r8[r0] = r20;
            r0 = 49;
            r8[r0] = r17;
            r22 = r17;
          case 1930:
            if (r4) { block = 1940; continue; }
            r27 = r18.accent;
            block = 1945; continue;
          case 1940:
            r27 = r18.textMuted;
          case 1945:
            r3 = r7[15];
            r0 = r3 * r26;
            r17 = H.globalValue("HermesInternal");
            r17 = r17.concat;
            r30 = " ";
            r23 = "";
            r21 = Reflect.apply(r17, r23, [r0, r30, r3]);
            r17 = r8[50];
            if (!(r17 === r27)) { block = 2004; continue; }
            r17 = r8[51];
            if (!(r17 === r21)) { block = 2004; continue; }
            r20 = r8[52];
            block = 2130; continue;
          case 2004:
            r17 = r7[7];
            r29 = r17.jsx;
            r17 = r7[3];
            r28 = r17.Circle;
            r17 = {cx: 14, cy: 14, r: null, stroke: null, strokeWidth: null, fill: "none", strokeLinecap: "round", strokeDasharray: null, transform: null};
            r3 = r7[14];
            r17.r = r3;
            r17.stroke = r27;
            r3 = r7[13];
            r17.strokeWidth = r3;
            r17.strokeDasharray = r21;
            r31 = H.globalValue("HermesInternal");
            r33 = r31.concat;
            r34 = ")";
            r0 = 14;
            r38 = "rotate(-90 ";
            r37 = r0;
            r36 = r30;
            r35 = r0;
            r31 = Reflect.apply(r33, r38, [r37, r36, r35, r34]);
            r17.transform = r31;
            r17 = Reflect.apply(r29, r2, [r28, r17]);
            r0 = 50;
            r8[r0] = r27;
            r0 = 51;
            r8[r0] = r21;
            r0 = 52;
            r8[r0] = r17;
            r20 = r17;
          case 2130:
            r17 = r8[53];
            if (!(r17 === r22)) { block = 2152; continue; }
            r17 = r8[54];
            if (!(r17 === r20)) { block = 2152; continue; }
            r21 = r8[55];
            block = 2238; continue;
          case 2152:
            r17 = r7[7];
            r28 = r17.jsxs;
            r17 = r7[3];
            r27 = r17.default;
            r17 = {width: null, height: null, children: null};
            r3 = r7[12];
            r17.width = r3;
            r17.height = r3;
            r29 = [];
            r29[0] = r22;
            r29[1] = r20;
            r17.children = r29;
            r17 = Reflect.apply(r28, r2, [r27, r17]);
            r0 = 53;
            r8[r0] = r22;
            r0 = 54;
            r8[r0] = r20;
            r0 = 55;
            r8[r0] = r17;
            r21 = r17;
          case 2238:
            r20 = r8[56];
            r17 = r18.text;
            if (!(r20 === r17)) { block = 2257; continue; }
            r22 = r8[57];
            block = 2316; continue;
          case 2257:
            r17 = r7[17];
            r20 = r17.shareText;
            r17 = [];
            r17[0] = r20;
            r20 = {color: null};
            r27 = r18.text;
            r20.color = r27;
            r17[1] = r20;
            r20 = r18.text;
            r0 = 56;
            r8[r0] = r20;
            r0 = 57;
            r8[r0] = r17;
            r22 = r17;
          case 2316:
            r17 = r8[58];
            if (!(r17 === r26)) { block = 2330; continue; }
            r20 = r8[59];
            block = 2370; continue;
          case 2330:
            r27 = H.globalValue("Math");
            r17 = r27.round;
            r0 = 100;
            r0 = r26 * r0;
            r17 = Reflect.apply(r17, r27, [r0]);
            r0 = 58;
            r8[r0] = r26;
            r0 = 59;
            r8[r0] = r17;
            r20 = r17;
          case 2370:
            r16 = H.globalValue("HermesInternal");
            r17 = r16.concat;
            r16 = "%";
            r17 = Reflect.apply(r17, r23, [r20, r16]);
            r16 = r8[60];
            if (!(r16 === r22)) { block = 2415; continue; }
            r16 = r8[61];
            if (!(r16 === r17)) { block = 2415; continue; }
            r20 = r8[62];
            block = 2481; continue;
          case 2415:
            r16 = r7[7];
            r26 = r16.jsx;
            r16 = r7[6];
            r23 = r16.default;
            r16 = {style: null, numberOfLines: 1, children: null};
            r16.style = r22;
            r16.children = r17;
            r16 = Reflect.apply(r26, r2, [r23, r16]);
            r0 = 60;
            r8[r0] = r22;
            r0 = 61;
            r8[r0] = r17;
            r0 = 62;
            r8[r0] = r16;
            r20 = r16;
          case 2481:
            r16 = r8[63];
            if (!(r16 === r21)) { block = 2503; continue; }
            r16 = r8[64];
            if (!(r16 === r20)) { block = 2503; continue; }
            r17 = r8[65];
            block = 2577; continue;
          case 2503:
            r16 = r7[7];
            r23 = r16.jsxs;
            r16 = r7[2];
            r22 = r16.View;
            r16 = {style: null, children: null};
            r16.style = r24;
            r24 = [];
            r24[0] = r21;
            r24[1] = r20;
            r16.children = r24;
            r16 = Reflect.apply(r23, r2, [r22, r16]);
            r0 = 63;
            r8[r0] = r21;
            r0 = 64;
            r8[r0] = r20;
            r0 = 65;
            r8[r0] = r16;
            r17 = r16;
          case 2577:
            r20 = r8[66];
            r16 = r18.textMuted;
            if (!(r20 === r16)) { block = 2596; continue; }
            r21 = r8[67];
            block = 2655; continue;
          case 2596:
            r16 = r7[17];
            r20 = r16.statLabel;
            r16 = [];
            r16[0] = r20;
            r20 = {color: null};
            r22 = r18.textMuted;
            r20.color = r22;
            r16[1] = r20;
            r20 = r18.textMuted;
            r0 = 66;
            r8[r0] = r20;
            r0 = 67;
            r8[r0] = r16;
            r21 = r16;
          case 2655:
            r16 = r8[68];
            if (!(r16 === r10)) { block = 2669; continue; }
            r20 = r8[69];
            block = 2695; continue;
          case 2669:
            r16 = "stats.kpi.turns";
            r16 = Reflect.apply(r10, r2, [r16]);
            r0 = 68;
            r8[r0] = r10;
            r0 = 69;
            r8[r0] = r16;
            r20 = r16;
          case 2695:
            r16 = r8[70];
            if (!(r16 === r21)) { block = 2717; continue; }
            r16 = r8[71];
            if (!(r16 === r20)) { block = 2717; continue; }
            r23 = r8[72];
            block = 2791; continue;
          case 2717:
            r16 = r7[7];
            r24 = r16.jsxs;
            r16 = r7[6];
            r22 = r16.default;
            r16 = {style: null, children: null};
            r16.style = r21;
            r26 = [];
            r26[0] = r20;
            r26[1] = r30;
            r16.children = r26;
            r16 = Reflect.apply(r24, r2, [r22, r16]);
            r0 = 70;
            r8[r0] = r21;
            r0 = 71;
            r8[r0] = r20;
            r0 = 72;
            r8[r0] = r16;
            r23 = r16;
          case 2791:
            r20 = r8[73];
            r16 = r18.text;
            if (!(r20 === r16)) { block = 2810; continue; }
            r21 = r8[74];
            block = 2869; continue;
          case 2810:
            r16 = r7[17];
            r20 = r16.statValue;
            r16 = [];
            r16[0] = r20;
            r20 = {color: null};
            r22 = r18.text;
            r20.color = r22;
            r16[1] = r20;
            r20 = r18.text;
            r0 = 73;
            r8[r0] = r20;
            r0 = 74;
            r8[r0] = r16;
            r21 = r16;
          case 2869:
            r20 = r8[75];
            r16 = r19.turns;
            if (!(r20 === r16)) { block = 2889; continue; }
            r20 = r8[76];
            block = 2938; continue;
          case 2889:
            r16 = r15[15];
            r16 = Reflect.apply(r25, r2, [r16]);
            r22 = r16.formatCount;
            r16 = r19.turns;
            r16 = Reflect.apply(r22, r2, [r16]);
            r22 = r19.turns;
            r0 = 75;
            r8[r0] = r22;
            r0 = 76;
            r8[r0] = r16;
            r20 = r16;
          case 2938:
            r16 = r8[77];
            if (!(r16 === r21)) { block = 2960; continue; }
            r16 = r8[78];
            if (!(r16 === r20)) { block = 2960; continue; }
            r22 = r8[79];
            block = 3022; continue;
          case 2960:
            r16 = r7[7];
            r26 = r16.jsx;
            r16 = r7[6];
            r24 = r16.default;
            r16 = {style: null, children: null};
            r16.style = r21;
            r16.children = r20;
            r16 = Reflect.apply(r26, r2, [r24, r16]);
            r0 = 77;
            r8[r0] = r21;
            r0 = 78;
            r8[r0] = r20;
            r0 = 79;
            r8[r0] = r16;
            r22 = r16;
          case 3022:
            r20 = r8[80];
            r16 = r18.textMuted;
            if (!(r20 === r16)) { block = 3041; continue; }
            r21 = r8[81];
            block = 3138; continue;
          case 3041:
            r16 = r7[7];
            r24 = r16.jsx;
            r16 = r7[6];
            r20 = r16.default;
            r16 = {style: null, children: "  ·  "};
            r26 = r7[17];
            r27 = r26.statLabel;
            r26 = [];
            r26[0] = r27;
            r27 = {color: null};
            r28 = r18.textMuted;
            r27.color = r28;
            r26[1] = r27;
            r16.style = r26;
            r16 = Reflect.apply(r24, r2, [r20, r16]);
            r20 = r18.textMuted;
            r0 = 80;
            r8[r0] = r20;
            r0 = 81;
            r8[r0] = r16;
            r21 = r16;
          case 3138:
            r20 = r8[82];
            r16 = r18.textMuted;
            if (!(r20 === r16)) { block = 3157; continue; }
            r26 = r8[83];
            block = 3216; continue;
          case 3157:
            r16 = r7[17];
            r20 = r16.statLabel;
            r16 = [];
            r16[0] = r20;
            r20 = {color: null};
            r24 = r18.textMuted;
            r20.color = r24;
            r16[1] = r20;
            r20 = r18.textMuted;
            r0 = 82;
            r8[r0] = r20;
            r0 = 83;
            r8[r0] = r16;
            r26 = r16;
          case 3216:
            r16 = r8[84];
            if (!(r16 === r10)) { block = 3230; continue; }
            r24 = r8[85];
            block = 3256; continue;
          case 3230:
            r16 = "stats.kpi.billed";
            r16 = Reflect.apply(r10, r2, [r16]);
            r0 = 84;
            r8[r0] = r10;
            r0 = 85;
            r8[r0] = r16;
            r24 = r16;
          case 3256:
            r16 = r8[86];
            if (!(r16 === r26)) { block = 3278; continue; }
            r16 = r8[87];
            if (!(r16 === r24)) { block = 3278; continue; }
            r20 = r8[88];
            block = 3352; continue;
          case 3278:
            r16 = r7[7];
            r28 = r16.jsxs;
            r16 = r7[6];
            r27 = r16.default;
            r16 = {style: null, children: null};
            r16.style = r26;
            r29 = [];
            r29[0] = r24;
            r29[1] = r30;
            r16.children = r29;
            r16 = Reflect.apply(r28, r2, [r27, r16]);
            r0 = 86;
            r8[r0] = r26;
            r0 = 87;
            r8[r0] = r24;
            r0 = 88;
            r8[r0] = r16;
            r20 = r16;
          case 3352:
            r24 = r8[89];
            r16 = r18.text;
            if (!(r24 === r16)) { block = 3371; continue; }
            r24 = r8[90];
            block = 3430; continue;
          case 3371:
            r16 = r7[17];
            r26 = r16.statValue;
            r16 = [];
            r16[0] = r26;
            r26 = {color: null};
            r27 = r18.text;
            r26.color = r27;
            r16[1] = r26;
            r26 = r18.text;
            r0 = 89;
            r8[r0] = r26;
            r0 = 90;
            r8[r0] = r16;
            r24 = r16;
          case 3430:
            r26 = r8[91];
            r16 = r19.billedTokens;
            if (!(r26 === r16)) { block = 3450; continue; }
            r16 = r8[92];
            block = 3499; continue;
          case 3450:
            r15 = r15[15];
            r15 = Reflect.apply(r25, r2, [r15]);
            r25 = r15.formatTokens;
            r15 = r19.billedTokens;
            r15 = Reflect.apply(r25, r2, [r15]);
            r19 = r19.billedTokens;
            r0 = 91;
            r8[r0] = r19;
            r0 = 92;
            r8[r0] = r15;
            r16 = r15;
          case 3499:
            r15 = r8[93];
            if (!(r15 === r24)) { block = 3521; continue; }
            r15 = r8[94];
            if (!(r15 === r16)) { block = 3521; continue; }
            r19 = r8[95];
            block = 3583; continue;
          case 3521:
            r15 = r7[7];
            r26 = r15.jsx;
            r15 = r7[6];
            r25 = r15.default;
            r15 = {style: null, children: null};
            r15.style = r24;
            r15.children = r16;
            r15 = Reflect.apply(r26, r2, [r25, r15]);
            r0 = 93;
            r8[r0] = r24;
            r0 = 94;
            r8[r0] = r16;
            r0 = 95;
            r8[r0] = r15;
            r19 = r15;
          case 3583:
            r15 = r8[96];
            if (!(r15 === r23)) { block = 3629; continue; }
            r15 = r8[97];
            if (!(r15 === r22)) { block = 3629; continue; }
            r15 = r8[98];
            if (!(r15 === r21)) { block = 3629; continue; }
            r15 = r8[99];
            if (!(r15 === r20)) { block = 3629; continue; }
            r15 = r8[100];
            if (!(r15 === r19)) { block = 3629; continue; }
            r16 = r8[101];
            block = 3750; continue;
          case 3629:
            r15 = r7[7];
            r25 = r15.jsxs;
            r15 = r7[6];
            r24 = r15.default;
            r15 = {style: null, numberOfLines: 1, children: null};
            r26 = r7[17];
            r26 = r26.sessionStatLine;
            r15.style = r26;
            r26 = [];
            r26[0] = r23;
            r26[1] = r22;
            r26[2] = r21;
            r26[3] = r20;
            r26[4] = r19;
            r15.children = r26;
            r15 = Reflect.apply(r25, r2, [r24, r15]);
            r0 = 96;
            r8[r0] = r23;
            r0 = 97;
            r8[r0] = r22;
            r0 = 98;
            r8[r0] = r21;
            r0 = 99;
            r8[r0] = r20;
            r0 = 100;
            r8[r0] = r19;
            r0 = 101;
            r8[r0] = r15;
            r16 = r15;
          case 3750:
            r19 = r8[102];
            r15 = r18.innerBlockBg;
            if (!(r19 === r15)) { block = 3802; continue; }
            r19 = r8[103];
            r15 = r18.textMuted;
            if (!(r19 === r15)) { block = 3802; continue; }
            r15 = r8[104];
            if (!(r15 === r4)) { block = 3802; continue; }
            r15 = r8[105];
            if (!(r15 === r10)) { block = 3802; continue; }
            r15 = r8[106];
            block = 4011; continue;
          case 3802:
            r6 = null;
            if (!r4) { block = 3962; continue; }
            r22 = r7[7];
            r21 = r22.jsx;
            r19 = r7[2];
            r20 = r19.View;
            r19 = {style: null, children: null};
            r25 = r7[17];
            r24 = r25.goneBadge;
            r23 = [];
            r23[0] = r24;
            r24 = {backgroundColor: null};
            r26 = r18.innerBlockBg;
            r24.backgroundColor = r26;
            r23[1] = r24;
            r19.style = r23;
            r24 = r22.jsx;
            r22 = r7[6];
            r23 = r22.default;
            r22 = {style: null, children: null};
            r26 = r25.goneText;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r18.textMuted;
            r26.color = r27;
            r25[1] = r26;
            r22.style = r25;
            r25 = "stats.sessions.goneBadge";
            r25 = Reflect.apply(r10, r2, [r25]);
            r22.children = r25;
            r22 = Reflect.apply(r24, r2, [r23, r22]);
            r19.children = r22;
            r6 = Reflect.apply(r21, r2, [r20, r19]);
          case 3962:
            r19 = r18.innerBlockBg;
            r0 = 102;
            r8[r0] = r19;
            r18 = r18.textMuted;
            r0 = 103;
            r8[r0] = r18;
            r0 = 104;
            r8[r0] = r4;
            r0 = 105;
            r8[r0] = r10;
            r0 = 106;
            r8[r0] = r6;
            r15 = r6;
          case 4011:
            r6 = r8[107];
            if (!(r6 === r17)) { block = 4041; continue; }
            r6 = r8[108];
            if (!(r6 === r16)) { block = 4041; continue; }
            r6 = r8[109];
            if (!(r6 === r15)) { block = 4041; continue; }
            r10 = r8[110];
            block = 4136; continue;
          case 4041:
            r6 = r7[7];
            r19 = r6.jsxs;
            r6 = r7[2];
            r18 = r6.View;
            r6 = {style: null, children: null};
            r20 = r7[17];
            r20 = r20.sessionBody;
            r6.style = r20;
            r20 = [];
            r20[0] = r17;
            r20[1] = r16;
            r20[2] = r15;
            r6.children = r20;
            r6 = Reflect.apply(r19, r2, [r18, r6]);
            r0 = 107;
            r8[r0] = r17;
            r0 = 108;
            r8[r0] = r16;
            r0 = 109;
            r8[r0] = r15;
            r0 = 110;
            r8[r0] = r6;
            r10 = r6;
          case 4136:
            r6 = r8[111];
            if (!(r6 === r14)) { block = 4190; continue; }
            r6 = r8[112];
            if (!(r6 === r13)) { block = 4190; continue; }
            r6 = r8[113];
            if (!(r6 === r12)) { block = 4190; continue; }
            r6 = r8[114];
            if (!(r6 === r11)) { block = 4190; continue; }
            r6 = r8[115];
            if (!(r6 === r10)) { block = 4190; continue; }
            r6 = r8[116];
            if (!(r6 === r9)) { block = 4190; continue; }
            r6 = r8[117];
            block = 4295; continue;
          case 4190:
            r7 = r7[7];
            r15 = r7.jsxs;
            r7 = {accessible: null, accessibilityLabel: null, style: null, children: null};
            r7.accessible = r12;
            r7.accessibilityLabel = r11;
            r7.style = r9;
            r16 = [];
            r16[0] = r13;
            r16[1] = r10;
            r7.children = r16;
            r7 = Reflect.apply(r15, r2, [r14, r7]);
            r0 = 111;
            r8[r0] = r14;
            r0 = 112;
            r8[r0] = r13;
            r0 = 113;
            r8[r0] = r12;
            r0 = 114;
            r8[r0] = r11;
            r0 = 115;
            r8[r0] = r10;
            r0 = 116;
            r8[r0] = r9;
            r0 = 117;
            r8[r0] = r7;
            r6 = r7;
          case 4295:
            return r6;
        }
      }
    }, env);
  }

  // F16334 · _temp3
  function make16334(env) {
    return H.capture(function _temp3(arg1) {
      const global_Boolean = H.globalValue("Boolean");
      return global_Boolean(arg1);
    }, env);
  }

  // F26849 · t15
  function make26849(env) {
    return H.capture(function t15(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = 1000;
            r5 = arg1;
            r0 = r5 * r2;
            r5 = env;
            r8 = r5[1];
            r5 = globalThis;
            r9 = H.globalValue("Math");
            r7 = r9.max;
            r10 = H.globalValue("Math");
            r6 = r10.round;
            r0 = r0 / r2;
            r6 = Reflect.apply(r6, r10, [r0]);
            r2 = 0;
            r6 = Reflect.apply(r7, r9, [r2, r6]);
            r0 = 60;
            if (r6 < r0) { block = 292; continue; }
            r9 = H.globalValue("Math");
            r7 = r9.floor;
            r1 = r6 / r0;
            r7 = Reflect.apply(r7, r9, [r1]);
            if (r7 < r0) { block = 268; continue; }
            r10 = H.globalValue("Math");
            r9 = r10.floor;
            r1 = r7 / r0;
            r10 = Reflect.apply(r9, r10, [r1]);
            r1 = 24;
            if (r10 < r1) { block = 205; continue; }
            r9 = H.globalValue("Math");
            r5 = r9.floor;
            r3 = r10 / r1;
            r9 = Reflect.apply(r5, r9, [r3]);
            r1 = r10 % r1;
            if (r1 === r2) { block = 181; continue; }
            r11 = {days: null, hours: null};
            r11.days = r9;
            r11.hours = r1;
            r5 = "stats.span.daysHours";
            r4 = void 0;
            r5 = Reflect.apply(r8, r4, [r5, r11]);
            block = 203; continue;
          case 181:
            r11 = {count: null};
            r11.count = r9;
            r9 = "stats.span.days";
            r4 = void 0;
            r5 = Reflect.apply(r8, r4, [r9, r11]);
          case 203:
            block = 314; continue;
          case 205:
            r0 = r7 % r0;
            if (r0 === r2) { block = 241; continue; }
            r11 = {hours: null, minutes: null};
            r11.hours = r10;
            r11.minutes = r0;
            r9 = "stats.span.hoursMinutes";
            r4 = void 0;
            r9 = Reflect.apply(r8, r4, [r9, r11]);
            block = 263; continue;
          case 241:
            r11 = {count: null};
            r11.count = r10;
            r10 = "stats.span.hours";
            r4 = void 0;
            r9 = Reflect.apply(r8, r4, [r10, r11]);
          case 263:
            r5 = r9;
            block = 314; continue;
          case 268:
            r9 = {count: null};
            r9.count = r7;
            r7 = "stats.span.minutes";
            r4 = void 0;
            r5 = Reflect.apply(r8, r4, [r7, r9]);
            block = 314; continue;
          case 292:
            r7 = {count: null};
            r7.count = r6;
            r6 = "stats.span.seconds";
            r4 = void 0;
            r5 = Reflect.apply(r8, r4, [r6, r7]);
          case 314:
            return r5;
        }
      }
    }, env);
  }

  // F26850 · t19
  function make26850(env) {
    return H.capture(function t19(arg1) {
      const value = env[1];
      const value2 = {count: null};
      const get_p = env.p;
      const value3 = get_p[0];
      const value4 = get_p[1];
      const value5 = value4[15];
      const value6 = value3(value5);
      const get_formatCount = value6.formatCount;
      const value7 = get_formatCount(arg1);
      value2.count = value7;
      return value("stats.kpi.daysSub", value2);
    }, env);
  }

  // F26851
  function make26851(env) {
    return H.capture(function fn26851(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r13 = env;
      r2 = arg1;
      r9 = env.p;
      r10 = r9[7];
      r5 = r10.jsxs;
      r7 = r9[2];
      r4 = r7.View;
      r3 = {style: null, children: null};
      r11 = r9[17];
      r8 = r11.kpiCell;
      r6 = [];
      r6[0] = r8;
      r8 = {width: null};
      r1 = r13[2];
      r12 = globalThis;
      r12 = H.globalValue("HermesInternal");
      r15 = r12.concat;
      r14 = "%";
      r12 = "";
      r0 = 100;
      r0 = r0 / r1;
      r12 = Reflect.apply(r15, r12, [r0, r14]);
      r8.width = r12;
      r6[1] = r8;
      r3.style = r6;
      r14 = r10.jsx;
      r8 = r9[5];
      r12 = r8.default;
      r6 = {style: null, children: null};
      r16 = r11.kpiLabel;
      r15 = [];
      r15[0] = r16;
      r16 = {color: null};
      r13 = r13[0];
      r17 = r13.textMuted;
      r16.color = r17;
      r15[1] = r16;
      r6.style = r15;
      r15 = r2.label;
      r6.children = r15;
      r1 = void 0;
      r12 = Reflect.apply(r14, r1, [r12, r6]);
      r6 = [];
      r6[0] = r12;
      r14 = r10.jsx;
      r12 = r9[0];
      r9 = r9[1];
      r9 = r9[16];
      r9 = Reflect.apply(r12, r1, [r9]);
      r12 = r9.CountUpText;
      r9 = {value: null, format: null, style: null, numberOfLines: 1, adjustsFontSizeToFit: true, minimumFontScale: 0.7, animateOnMount: true};
      r15 = r2.value;
      r9.value = r15;
      r15 = r2.format;
      r9.format = r15;
      r16 = r11.kpiValue;
      r15 = [];
      r15[0] = r16;
      r16 = {color: null};
      r17 = r13.text;
      r16.color = r17;
      r15[1] = r16;
      r9.style = r15;
      r9 = Reflect.apply(r14, r1, [r12, r9]);
      r6[1] = r9;
      r9 = r2.sub;
      r10 = r10.jsx;
      if (!(r9)) {
        r9 = r7.View;
        r7 = {style: null};
        r12 = r11.kpiSubPlaceholder;
        r7.style = r12;
        r7 = Reflect.apply(r10, r1, [r9, r7]);
      } else {
        r9 = r8.default;
        r8 = {style: null, children: null};
        r12 = r11.kpiSub;
        r11 = [];
        r11[0] = r12;
        r12 = {color: null};
        r13 = r13.textMuted;
        r12.color = r13;
        r11[1] = r12;
        r8.style = r11;
        r11 = r2.sub;
        r8.children = r11;
        r7 = Reflect.apply(r10, r1, [r9, r8]);
      }
      r6[2] = r7;
      r3.children = r6;
      r2 = r2.key;
      r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F26852 · _t
  function make26852(env) {
    return H.capture(function _t(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      r9 = arg1;
      r27 = r9.modelName;
      if (!(r27)) {
        r27 = r9.model;
      }
      r5 = r9.providerName;
      if (!(r5)) {
        r5 = r9.provider;
      }
      r20 = env;
      r18 = env.p;
      r11 = r18[4];
      r7 = r11.modelVendorColorKey;
      r6 = r9.provider;
      r3 = void 0;
      r21 = Reflect.apply(r7, r3, [r6]);
      r10 = r20[3];
      r1 = 0;
      r4 = r10 > r1;
      r23 = 0;
      if (r4) {
        r6 = globalThis;
        r8 = H.globalValue("Math");
        r7 = r8.min;
        r6 = r9.billedTokens;
        r6 = r6 / r10;
        r0 = 1;
        r23 = Reflect.apply(r7, r8, [r0, r6]);
      }
      r7 = [];
      r7[0] = r5;
      r5 = r9.requests;
      if (!(r5 > r1)) {
        r5 = [];
      } else {
        r10 = r20[2];
        r8 = {count: null};
        r12 = r18[0];
        r6 = r18[1];
        r6 = r6[15];
        r6 = Reflect.apply(r12, r3, [r6]);
        r12 = r6.formatCount;
        r6 = r9.requests;
        r6 = Reflect.apply(r12, r3, [r6]);
        r8.count = r6;
        r6 = "stats.models.requests";
        r8 = Reflect.apply(r10, r3, [r6, r8]);
        r6 = [];
        r6[0] = r8;
        r5 = r6;
      }
      r2 = 1;
      r33 = r7;
      r32 = r5;
      r31 = r2;
      r0 = H.append(r33, r32, r31);
      r10 = r20[2];
      r6 = {tokens: null};
      r25 = r18[0];
      r24 = r18[1];
      r5 = r24[15];
      r5 = Reflect.apply(r25, r3, [r5]);
      r8 = r5.formatTokens;
      r5 = r9.uncachedInputTokens;
      r5 = Reflect.apply(r8, r3, [r5]);
      r6.tokens = r5;
      r5 = "stats.models.input";
      r5 = Reflect.apply(r10, r3, [r5, r6]);
      H.own(r7, r0, r5, true);
      r0 = r0 + r2;
      r6 = {tokens: null};
      r5 = r24[15];
      r5 = Reflect.apply(r25, r3, [r5]);
      r8 = r5.formatTokens;
      r5 = r9.outputTokens;
      r5 = Reflect.apply(r8, r3, [r5]);
      r6.tokens = r5;
      r5 = "stats.models.output";
      r5 = Reflect.apply(r10, r3, [r5, r6]);
      H.own(r7, r0, r5, true);
      r5 = r9.cacheReadTokens;
      if (!(r5 > r1)) {
        r5 = [];
      } else {
        r8 = {tokens: null};
        r6 = r24[15];
        r6 = Reflect.apply(r25, r3, [r6]);
        r12 = r6.formatTokens;
        r6 = r9.cacheReadTokens;
        r6 = Reflect.apply(r12, r3, [r6]);
        r8.tokens = r6;
        r6 = "stats.models.cache";
        r8 = Reflect.apply(r10, r3, [r6, r8]);
        r6 = [];
        r6[0] = r8;
        r5 = r6;
      }
      r31 = r0 + r2;
      r33 = r7;
      r32 = r5;
      r0 = H.append(r33, r32, r31);
      r5 = r9.cacheWriteTokens;
      if (!(r5 > r1)) {
        r5 = [];
      } else {
        r8 = {tokens: null};
        r6 = r24[15];
        r6 = Reflect.apply(r25, r3, [r6]);
        r12 = r6.formatTokens;
        r6 = r9.cacheWriteTokens;
        r6 = Reflect.apply(r12, r3, [r6]);
        r8.tokens = r6;
        r6 = "stats.models.cacheWrite";
        r8 = Reflect.apply(r10, r3, [r6, r8]);
        r6 = [];
        r6[0] = r8;
        r5 = r6;
      }
      r33 = r7;
      r32 = r5;
      r31 = r0;
      r0 = H.append(r33, r32, r31);
      r6 = r7.join;
      r5 = " · ";
      r16 = Reflect.apply(r6, r7, [r5]);
      r15 = r18[7];
      r8 = r15.jsxs;
      r12 = r18[2];
      r7 = r12.View;
      r6 = {style: null, children: null};
      r5 = r18[17];
      r10 = r5.modelRow;
      r6.style = r10;
      r14 = r15.jsxs;
      r13 = r12.View;
      r10 = {style: null, children: null};
      r17 = r5.modelHead;
      r10.style = r17;
      r19 = r15.jsx;
      r17 = r11.default;
      r11 = {provider: null, modelName: null, vendor: null, vendors: null};
      r22 = r9.provider;
      r11.provider = r22;
      r11.modelName = r27;
      r22 = r9.vendor;
      r11.vendor = r22;
      r22 = r20[0];
      r11.vendors = r22;
      r11 = Reflect.apply(r19, r3, [r17, r11]);
      r17 = [];
      r17[0] = r11;
      r26 = r15.jsx;
      r11 = r18[5];
      r22 = r11.default;
      r19 = {style: null, children: null};
      r29 = r5.modelName;
      r28 = [];
      r28[0] = r29;
      r29 = {color: null};
      r20 = r20[1];
      r30 = r20.text;
      r29.color = r30;
      r28[1] = r29;
      r19.style = r28;
      r19.children = r27;
      r19 = Reflect.apply(r26, r3, [r22, r19]);
      r17[1] = r19;
      r22 = r15.jsx;
      r18 = r18[6];
      r19 = r18.default;
      r18 = {style: null, numberOfLines: 1, children: null};
      r27 = r5.modelBilled;
      r26 = [];
      r26[0] = r27;
      r27 = {color: null};
      r28 = r20.text;
      r27.color = r28;
      r26[1] = r27;
      r18.style = r26;
      r24 = r24[15];
      r24 = Reflect.apply(r25, r3, [r24]);
      r25 = r24.formatTokens;
      r24 = r9.billedTokens;
      r24 = Reflect.apply(r25, r3, [r24]);
      r18.children = r24;
      r18 = Reflect.apply(r22, r3, [r19, r18]);
      r17[2] = r18;
      r10.children = r17;
      r13 = Reflect.apply(r14, r3, [r13, r10]);
      r10 = [];
      r10[0] = r13;
      r14 = r15.jsx;
      r13 = r11.default;
      r11 = {style: null, children: null};
      r18 = r5.modelMeta;
      r17 = [];
      r17[0] = r18;
      r18 = {color: null};
      r19 = r20.textMuted;
      r18.color = r19;
      r17[1] = r18;
      r11.style = r17;
      r11.children = r16;
      r11 = Reflect.apply(r14, r3, [r13, r11]);
      r10[1] = r11;
      r14 = r15.jsx;
      r13 = r12.View;
      r11 = {style: null, children: null};
      r17 = r5.modelTrack;
      r16 = [];
      r16[0] = r17;
      r17 = {backgroundColor: null};
      r18 = r20.border;
      r17.backgroundColor = r18;
      r16[1] = r17;
      r11.style = r16;
      r17 = r15.jsx;
      r16 = r12.View;
      r15 = {style: null};
      r5 = r5.modelFill;
      r18 = [];
      r18[0] = r5;
      r19 = {width: null, backgroundColor: null};
      r5 = globalThis;
      r22 = H.globalValue("Math");
      r12 = r22.max;
      r0 = 100;
      r1 = r23 * r0;
      r0 = 2;
      r24 = Reflect.apply(r12, r22, [r1, r0]);
      r12 = H.globalValue("HermesInternal");
      r23 = r12.concat;
      r22 = "%";
      r12 = "";
      r22 = Reflect.apply(r23, r12, [r24, r22]);
      r19.width = r22;
      r20 = r20[r21];
      r19.backgroundColor = r20;
      r18[1] = r19;
      r15.style = r18;
      r15 = Reflect.apply(r17, r3, [r16, r15]);
      r11.children = r15;
      r11 = Reflect.apply(r14, r3, [r13, r11]);
      r10[2] = r11;
      r6.children = r10;
      r11 = r9.provider;
      r10 = r9.model;
      r5 = H.globalValue("HermesInternal");
      r9 = r5.concat;
      r5 = ":";
      r5 = Reflect.apply(r9, r12, [r11, r5, r10]);
      r5 = Reflect.apply(r8, r3, [r7, r6, r5]);
      return r5;
    }, env);
  }

  return make2346(void 0);
};
