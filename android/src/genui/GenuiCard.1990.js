// Metro 1990 · GenuiCard
module.exports = function(H) {
  // F1991
  function make1991(env) {
    return H.capture(function module1990(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make13937(void 0);
      scope[9] = make13938(scope);
      scope[10] = make13940(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.GENUI_CARD_RADIUS = void 0;
      exports.GenuiCard = make13933(scope);
      exports.GenuiCol = make13930(scope);
      exports.GenuiDivider = make13934(scope);
      exports.GenuiGrid = make13931(scope);
      exports.GenuiHero = make13936(scope);
      exports.GenuiRow = make13929(scope);
      exports.GenuiSpacer = make13935(scope);
      exports.accentBorder = make13932(void 0);
      exports.splitMetricValue = make13939(void 0);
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
      exports.GENUI_CARD_RADIUS = 12;
      scope[6] = 120;
      scope[7] = 12;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {col: null, grid: null, card: null, cardAccent: null, eyebrow: null, cardTitle: null, divider: null, dividerLabeled: null, dividerLine: null, dividerText: null, hero: null, heroValue: null, heroLabel: null, heroDelta: null, heroSpark: null, heroTitle: null, heroSubtitle: null, empty: null};
      const value11 = {flexDirection: "column"};
      value10.col = value11;
      const value12 = {flexDirection: "row", flexWrap: "wrap"};
      value10.grid = value12;
      const value13 = {borderRadius: 12, borderWidth: null, paddingHorizontal: 14, paddingVertical: 12, rowGap: 8};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value13.borderWidth = get_hairlineWidth;
      value10.card = value13;
      const value14 = {borderLeftWidth: 3};
      value10.cardAccent = value14;
      const value15 = {fontSize: 11, letterSpacing: 0.6, textTransform: "uppercase"};
      value10.eyebrow = value15;
      const value16 = {fontSize: 15, fontWeight: "600"};
      value10.cardTitle = value16;
      const value17 = {height: null};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet3.hairlineWidth;
      value17.height = get_hairlineWidth2;
      value10.divider = value17;
      const value18 = {flexDirection: "row", alignItems: "center", columnGap: 10};
      value10.dividerLabeled = value18;
      const value19 = {flex: 1, height: null};
      const get_StyleSheet4 = imported3.StyleSheet;
      const get_hairlineWidth3 = get_StyleSheet4.hairlineWidth;
      value19.height = get_hairlineWidth3;
      value10.dividerLine = value19;
      const value20 = {fontSize: 11, letterSpacing: 0.4};
      value10.dividerText = value20;
      const value21 = {borderRadius: 12, borderWidth: null, paddingHorizontal: 16, paddingVertical: 18, rowGap: 6};
      const get_StyleSheet5 = imported3.StyleSheet;
      const get_hairlineWidth4 = get_StyleSheet5.hairlineWidth;
      value21.borderWidth = get_hairlineWidth4;
      value10.hero = value21;
      const value22 = {fontSize: 44, lineHeight: 50, fontWeight: "700", fontVariant: null};
      const value23 = ["tabular-nums"];
      value22.fontVariant = value23;
      value10.heroValue = value22;
      const value24 = {fontSize: 13};
      value10.heroLabel = value24;
      const value25 = {fontSize: 13, fontWeight: "600"};
      value10.heroDelta = value25;
      const value26 = {marginTop: 4, marginBottom: 4};
      value10.heroSpark = value26;
      const value27 = {fontSize: 16, fontWeight: "600", marginTop: 4};
      value10.heroTitle = value27;
      const value28 = {marginTop: 2};
      value10.heroSubtitle = value28;
      const value29 = {fontSize: 13};
      value10.empty = value29;
      const value30 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[11] = value30;
      return void 0;
    }, env);
  }

  // F13929 · GenuiRow
  function make13929(env) {
    return H.capture(function GenuiRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = H.scope(env);
            r7 = r4[0];
            r6 = r4[1];
            r5 = r6[6];
            r1 = void 0;
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.c;
            r0 = 15;
            r5 = Reflect.apply(r5, r1, [r0]);
            r8 = arg1;
            r9 = r8.node;
            r8 = r6[7];
            r8 = Reflect.apply(r7, r1, [r8]);
            r8 = r8.useRenderNode;
            r8 = Reflect.apply(r8, r1, []);
            r3[0] = r8;
            r11 = r5[0];
            r10 = r9.props;
            r10 = r10.gap;
            if (!(r11 === r10)) { block = 93; continue; }
            r10 = r5[1];
            block = 149; continue;
          case 93:
            r11 = r6[8];
            r11 = Reflect.apply(r7, r1, [r11]);
            r12 = r11.asNumber;
            r11 = r9.props;
            r11 = r11.gap;
            r11 = Reflect.apply(r12, r1, [r11]);
            r12 = r9.props;
            r12 = r12.gap;
            r0 = 0;
            r5[r0] = r12;
            r0 = 1;
            r5[r0] = r11;
            r10 = r11;
          case 149:
            r11 = r9.props;
            r12 = r11.justify;
            r13 = "flex-start";
            r11 = "center";
            if (!(r12 === r11)) { block = 177; continue; }
            r13 = r11;
          case 177:
            r6 = r6[8];
            r6 = Reflect.apply(r7, r1, [r6]);
            r7 = r6.asBool;
            r6 = r9.props;
            r6 = r6.wrap;
            r6 = Reflect.apply(r7, r1, [r6]);
            r12 = "nowrap";
            if (!r6) { block = 221; continue; }
            r12 = "wrap";
          case 221:
            r2 = null;
            r11 = r10;
            if (!(r10 == r2)) { block = 233; continue; }
            r11 = 10;
          case 233:
            if (!(r10 == r2)) { block = 240; continue; }
            r10 = 10;
          case 240:
            r6 = r5[2];
            if (!(r6 === r13)) { block = 278; continue; }
            r6 = r5[3];
            if (!(r6 === r12)) { block = 278; continue; }
            r6 = r5[4];
            if (!(r6 === r11)) { block = 278; continue; }
            r6 = r5[5];
            if (!(r6 === r10)) { block = 278; continue; }
            r7 = r5[6];
            block = 342; continue;
          case 278:
            r6 = {flexDirection: "row", alignItems: "flex-start", justifyContent: null, flexWrap: null, columnGap: null, rowGap: null};
            r6.justifyContent = r13;
            r6.flexWrap = r12;
            r6.columnGap = r11;
            r6.rowGap = r10;
            r0 = 2;
            r5[r0] = r13;
            r0 = 3;
            r5[r0] = r12;
            r0 = 4;
            r5[r0] = r11;
            r0 = 5;
            r5[r0] = r10;
            r0 = 6;
            r5[r0] = r6;
            r7 = r6;
          case 342:
            r10 = r5[7];
            r6 = r9.items;
            if (!(r10 === r6)) { block = 369; continue; }
            r6 = r5[8];
            if (!(r6 === r8)) { block = 369; continue; }
            r6 = r5[9];
            block = 449; continue;
          case 369:
            r10 = r5[10];
            if (!(r10 === r8)) { block = 383; continue; }
            r11 = r5[11];
            block = 405; continue;
          case 383:
            r3 = make24694(r3);
            r0 = 10;
            r5[r0] = r8;
            r0 = 11;
            r5[r0] = r3;
            r11 = r3;
          case 405:
            r10 = r9.items;
            r3 = r10.map;
            r3 = Reflect.apply(r3, r10, [r11]);
            r9 = r9.items;
            r0 = 7;
            r5[r0] = r9;
            r0 = 8;
            r5[r0] = r8;
            r0 = 9;
            r5[r0] = r3;
            r6 = r3;
          case 449:
            r3 = r5[12];
            if (!(r3 === r7)) { block = 471; continue; }
            r3 = r5[13];
            if (!(r3 === r6)) { block = 471; continue; }
            r3 = r5[14];
            block = 533; continue;
          case 471:
            r8 = r4[5];
            r9 = r8.jsx;
            r4 = r4[3];
            r8 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r7;
            r4.children = r6;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 12;
            r5[r0] = r7;
            r0 = 13;
            r5[r0] = r6;
            r0 = 14;
            r5[r0] = r4;
            r3 = r4;
          case 533:
            return r3;
        }
      }
    }, env);
  }

  // F13930 · GenuiCol
  function make13930(env) {
    return H.capture(function GenuiCol(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = H.scope(env);
            r11 = r4[0];
            r7 = r4[1];
            r5 = r7[6];
            r1 = void 0;
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.c;
            r0 = 21;
            r5 = Reflect.apply(r5, r1, [r0]);
            r6 = arg1;
            r9 = r6.node;
            r6 = r7[7];
            r6 = Reflect.apply(r11, r1, [r6]);
            r6 = r6.useRenderNode;
            r6 = Reflect.apply(r6, r1, []);
            r3[0] = r6;
            r8 = r7[9];
            r8 = Reflect.apply(r11, r1, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r1, []);
            r10 = r8.colors;
            r12 = r5[0];
            r8 = r9.props;
            r8 = r8.gap;
            if (!(r12 === r8)) { block = 116; continue; }
            r8 = r5[1];
            block = 181; continue;
          case 116:
            r12 = r7[8];
            r12 = Reflect.apply(r11, r1, [r12]);
            r13 = r12.asNumber;
            r12 = r9.props;
            r12 = r12.gap;
            r12 = Reflect.apply(r13, r1, [r12]);
            r2 = null;
            if (!(r12 == r2)) { block = 155; continue; }
            r12 = 10;
          case 155:
            r13 = r9.props;
            r13 = r13.gap;
            r0 = 0;
            r5[r0] = r13;
            r0 = 1;
            r5[r0] = r12;
            r8 = r12;
          case 181:
            r7 = r7[8];
            r7 = Reflect.apply(r11, r1, [r7]);
            r11 = r7.asNumber;
            r7 = r9.props;
            r7 = r7.width;
            r11 = Reflect.apply(r11, r1, [r7]);
            r7 = r5[2];
            if (!(r7 === r11)) { block = 225; continue; }
            r12 = r5[3];
            block = 313; continue;
          case 225:
            if (r11 === r1) { block = 242; continue; }
            r0 = 0;
            if (!(r11 > r0)) { block = 242; continue; }
            r0 = 100;
            if (r11 <= r0) { block = 254; continue; }
          case 242:
            r7 = {flex: 1, minWidth: 0};
            block = 296; continue;
          case 254:
            r13 = {width: null};
            r14 = globalThis;
            r14 = H.globalValue("HermesInternal");
            r16 = r14.concat;
            r15 = "%";
            r14 = "";
            r14 = Reflect.apply(r16, r14, [r11, r15]);
            r13.width = r14;
            r7 = r13;
          case 296:
            r0 = 2;
            r5[r0] = r11;
            r0 = 3;
            r5[r0] = r7;
            r12 = r7;
          case 313:
            r7 = r5[4];
            if (!(r7 === r8)) { block = 327; continue; }
            r11 = r5[5];
            block = 354; continue;
          case 327:
            r7 = {rowGap: null};
            r7.rowGap = r8;
            r0 = 4;
            r5[r0] = r8;
            r0 = 5;
            r5[r0] = r7;
            r11 = r7;
          case 354:
            r7 = r5[6];
            if (!(r7 === r12)) { block = 376; continue; }
            r7 = r5[7];
            if (!(r7 === r11)) { block = 376; continue; }
            r8 = r5[8];
            block = 426; continue;
          case 376:
            r7 = r4[11];
            r13 = r7.col;
            r7 = [];
            r7[0] = r13;
            r7[1] = r11;
            r7[2] = r12;
            r0 = 6;
            r5[r0] = r12;
            r0 = 7;
            r5[r0] = r11;
            r0 = 8;
            r5[r0] = r7;
            r8 = r7;
          case 426:
            r11 = r5[9];
            r7 = r9.items;
            if (!(r11 === r7)) { block = 453; continue; }
            r7 = r5[10];
            if (!(r7 === r6)) { block = 453; continue; }
            r7 = r5[11];
            block = 533; continue;
          case 453:
            r11 = r5[12];
            if (!(r11 === r6)) { block = 467; continue; }
            r12 = r5[13];
            block = 489; continue;
          case 467:
            r3 = make24695(r3);
            r0 = 12;
            r5[r0] = r6;
            r0 = 13;
            r5[r0] = r3;
            r12 = r3;
          case 489:
            r11 = r9.items;
            r3 = r11.map;
            r3 = Reflect.apply(r3, r11, [r12]);
            r11 = r9.items;
            r0 = 9;
            r5[r0] = r11;
            r0 = 10;
            r5[r0] = r6;
            r0 = 11;
            r5[r0] = r3;
            r7 = r3;
          case 533:
            r3 = r5[14];
            if (!(r3 === r10)) { block = 568; continue; }
            r6 = r5[15];
            r3 = r9.items;
            r3 = r3.length;
            if (!(r6 === r3)) { block = 568; continue; }
            r6 = r5[16];
            block = 695; continue;
          case 568:
            r3 = r9.items;
            r11 = r3.length;
            r0 = 0;
            r3 = null;
            if (!(r11 === r0)) { block = 661; continue; }
            r11 = r4[5];
            r13 = r11.jsx;
            r11 = r4[4];
            r12 = r11.default;
            r11 = {style: null, children: " "};
            r14 = r4[11];
            r15 = r14.empty;
            r14 = [];
            r14[0] = r15;
            r15 = {color: null};
            r16 = r10.textMuted;
            r15.color = r16;
            r14[1] = r15;
            r11.style = r14;
            r3 = Reflect.apply(r13, r1, [r12, r11]);
          case 661:
            r0 = 14;
            r5[r0] = r10;
            r9 = r9.items;
            r9 = r9.length;
            r0 = 15;
            r5[r0] = r9;
            r0 = 16;
            r5[r0] = r3;
            r6 = r3;
          case 695:
            r3 = r5[17];
            if (!(r3 === r8)) { block = 725; continue; }
            r3 = r5[18];
            if (!(r3 === r7)) { block = 725; continue; }
            r3 = r5[19];
            if (!(r3 === r6)) { block = 725; continue; }
            r3 = r5[20];
            block = 806; continue;
          case 725:
            r9 = r4[5];
            r10 = r9.jsxs;
            r4 = r4[3];
            r9 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r8;
            r11 = [];
            r11[0] = r7;
            r11[1] = r6;
            r4.children = r11;
            r4 = Reflect.apply(r10, r1, [r9, r4]);
            r0 = 17;
            r5[r0] = r8;
            r0 = 18;
            r5[r0] = r7;
            r0 = 19;
            r5[r0] = r6;
            r0 = 20;
            r5[r0] = r4;
            r3 = r4;
          case 806:
            return r3;
        }
      }
    }, env);
  }

  // F13931 · GenuiGrid
  function make13931(env) {
    return H.capture(function GenuiGrid(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r6 = H.scope(env);
            r16 = r7[0];
            r10 = r7[1];
            r8 = r10[6];
            r3 = void 0;
            r8 = Reflect.apply(r16, r3, [r8]);
            r8 = r8.c;
            r0 = 26;
            r8 = Reflect.apply(r8, r3, [r0]);
            r9 = arg1;
            r13 = r9.node;
            r9 = r10[7];
            r9 = Reflect.apply(r16, r3, [r9]);
            r9 = r9.useRenderNode;
            r12 = Reflect.apply(r9, r3, []);
            r6[0] = r12;
            r11 = r8[0];
            r9 = r13.props;
            r9 = r9.cols;
            if (!(r11 === r9)) { block = 113; continue; }
            r11 = r8[1];
            r9 = r13.props;
            r9 = r9.columns;
            if (!(r11 === r9)) { block = 113; continue; }
            r15 = r8[2];
            block = 233; continue;
          case 113:
            r9 = r10[8];
            r9 = Reflect.apply(r16, r3, [r9]);
            r11 = r9.asNumber;
            r9 = r13.props;
            r9 = r9.cols;
            r9 = Reflect.apply(r11, r3, [r9]);
            r4 = null;
            if (!(r9 == r4)) { block = 181; continue; }
            r11 = r10[8];
            r11 = Reflect.apply(r16, r3, [r11]);
            r14 = r11.asNumber;
            r11 = r13.props;
            r11 = r11.columns;
            r9 = Reflect.apply(r14, r3, [r11]);
          case 181:
            if (!(r9 == r4)) { block = 188; continue; }
            r9 = 2;
          case 188:
            r11 = r13.props;
            r11 = r11.cols;
            r0 = 0;
            r8[r0] = r11;
            r11 = r13.props;
            r11 = r11.columns;
            r0 = 1;
            r8[r0] = r11;
            r0 = 2;
            r8[r0] = r9;
            r15 = r9;
          case 233:
            r9 = r10[10];
            r9 = Reflect.apply(r16, r3, [r9]);
            r9 = r9.useSettledMeasured;
            r1 = 0;
            r17 = Reflect.apply(r9, r3, [r1]);
            r6[1] = r17;
            r9 = r17.value;
            r11 = r8[3];
            if (!(r11 === r17)) { block = 278; continue; }
            r11 = r8[4];
            block = 300; continue;
          case 278:
            r14 = make24696(r6);
            r0 = 3;
            r8[r0] = r17;
            r0 = 4;
            r8[r0] = r14;
            r11 = r14;
          case 300:
            r17 = r8[5];
            r14 = r13.props;
            r14 = r14.gap;
            if (!(r17 === r14)) { block = 324; continue; }
            r14 = r8[6];
            block = 390; continue;
          case 324:
            r10 = r10[8];
            r10 = Reflect.apply(r16, r3, [r10]);
            r16 = r10.asNumber;
            r10 = r13.props;
            r10 = r10.gap;
            r10 = Reflect.apply(r16, r3, [r10]);
            r4 = null;
            if (!(r10 == r4)) { block = 363; continue; }
            r10 = 10;
          case 363:
            r16 = r13.props;
            r16 = r16.gap;
            r0 = 5;
            r8[r0] = r16;
            r0 = 6;
            r8[r0] = r10;
            r14 = r10;
          case 390:
            r6[2] = r14;
            r10 = r8[7];
            if (!(r10 === r15)) { block = 408; continue; }
            r19 = r8[8];
            block = 443; continue;
          case 408:
            r10 = globalThis;
            r16 = H.globalValue("Math");
            r10 = r16.round;
            r10 = Reflect.apply(r10, r16, [r15]);
            r0 = 7;
            r8[r0] = r15;
            r0 = 8;
            r8[r0] = r10;
            r19 = r10;
          case 443:
            r18 = globalThis;
            r16 = H.globalValue("Math");
            r15 = r16.max;
            r17 = H.globalValue("Math");
            r10 = r17.min;
            r0 = 6;
            r10 = Reflect.apply(r10, r17, [r0, r19]);
            r0 = 1;
            r20 = Reflect.apply(r15, r16, [r0, r10]);
            r15 = r20;
            if (r9 <= r1) { block = 564; continue; }
            r16 = H.globalValue("Math");
            r10 = r16.floor;
            r19 = r9 + r14;
            r4 = r7[6];
            r17 = r4 + r14;
            r2 = r19 / r17;
            r10 = Reflect.apply(r10, r16, [r2]);
            r17 = H.globalValue("Math");
            r16 = r17.max;
            r19 = H.globalValue("Math");
            r18 = r19.min;
            if (r10) { block = 552; continue; }
            r10 = r0;
          case 552:
            r10 = Reflect.apply(r18, r19, [r20, r10]);
            r15 = Reflect.apply(r16, r17, [r0, r10]);
          case 564:
            r6[3] = r15;
            r5 = r9 > r1;
            r4 = void 0;
            if (!r5) { block = 593; continue; }
            r0 = r15 - r0;
            r0 = r14 * r0;
            r0 = r9 - r0;
            r4 = r0 / r15;
          case 593:
            r6[4] = r4;
            r9 = r8[9];
            if (!(r9 === r14)) { block = 611; continue; }
            r10 = r8[10];
            block = 664; continue;
          case 611:
            r9 = r7[11];
            r16 = r9.grid;
            r9 = [];
            r9[0] = r16;
            r16 = {columnGap: null, rowGap: null};
            r16.columnGap = r14;
            r16.rowGap = r14;
            r9[1] = r16;
            r0 = 9;
            r8[r0] = r14;
            r0 = 10;
            r8[r0] = r9;
            r10 = r9;
          case 664:
            r9 = r8[11];
            if (!(r9 === r4)) { block = 718; continue; }
            r9 = r8[12];
            if (!(r9 === r15)) { block = 718; continue; }
            r9 = r8[13];
            if (!(r9 === r14)) { block = 718; continue; }
            r16 = r8[14];
            r9 = r13.items;
            if (!(r16 === r9)) { block = 718; continue; }
            r9 = r8[15];
            if (!(r9 === r12)) { block = 718; continue; }
            r9 = r8[16];
            block = 864; continue;
          case 718:
            r16 = r8[17];
            if (!(r16 === r4)) { block = 756; continue; }
            r16 = r8[18];
            if (!(r16 === r15)) { block = 756; continue; }
            r16 = r8[19];
            if (!(r16 === r14)) { block = 756; continue; }
            r16 = r8[20];
            if (!(r16 === r12)) { block = 756; continue; }
            r17 = r8[21];
            block = 799; continue;
          case 756:
            r6 = make24697(r6);
            r0 = 17;
            r8[r0] = r4;
            r0 = 18;
            r8[r0] = r15;
            r0 = 19;
            r8[r0] = r14;
            r0 = 20;
            r8[r0] = r12;
            r0 = 21;
            r8[r0] = r6;
            r17 = r6;
          case 799:
            r16 = r13.items;
            r6 = r16.map;
            r6 = Reflect.apply(r6, r16, [r17]);
            r0 = 11;
            r8[r0] = r4;
            r0 = 12;
            r8[r0] = r15;
            r0 = 13;
            r8[r0] = r14;
            r13 = r13.items;
            r0 = 14;
            r8[r0] = r13;
            r0 = 15;
            r8[r0] = r12;
            r0 = 16;
            r8[r0] = r6;
            r9 = r6;
          case 864:
            r6 = r8[22];
            if (!(r6 === r11)) { block = 894; continue; }
            r6 = r8[23];
            if (!(r6 === r10)) { block = 894; continue; }
            r6 = r8[24];
            if (!(r6 === r9)) { block = 894; continue; }
            r6 = r8[25];
            block = 971; continue;
          case 894:
            r12 = r7[5];
            r13 = r12.jsx;
            r7 = r7[3];
            r12 = r7.View;
            r7 = {onLayout: null, style: null, children: null};
            r7.onLayout = r11;
            r7.style = r10;
            r7.children = r9;
            r7 = Reflect.apply(r13, r3, [r12, r7]);
            r0 = 22;
            r8[r0] = r11;
            r0 = 23;
            r8[r0] = r10;
            r0 = 24;
            r8[r0] = r9;
            r0 = 25;
            r8[r0] = r7;
            r6 = r7;
          case 971:
            return r6;
        }
      }
    }, env);
  }

  // F13932 · accentBorder
  function make13932(env) {
    return H.capture(function accentBorder(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r1 = r2.trim;
      r2 = Reflect.apply(r1, r2, []);
      r1 = r2.toLowerCase;
      r4 = Reflect.apply(r1, r2, []);
      r1 = arg2;
      r3 = "primary";
      if (!(r3 === r4)) {
        r3 = "accent";
        if (!(r3 === r4)) {
          r3 = "success";
          if (!(r3 === r4)) {
            r3 = "warn";
            if (!(r3 === r4)) {
              r3 = "warning";
              if (!(r3 === r4)) {
                r3 = "danger";
                if (!(r3 === r4)) {
                  r3 = "error";
                  if (!(r3 === r4)) {
                    r3 = "muted";
                    if (!(r3 === r4)) {
                      r4 = new RegExp("^#[0-9a-f]{3,8}$", "i");
                      r3 = r4.test;
                      r3 = Reflect.apply(r3, r4, [r2]);
                      if (!(r3)) {
                        r4 = new RegExp("^rgba?\\(", "i");
                        r3 = r4.test;
                        r3 = Reflect.apply(r3, r4, [r2]);
                        if (!(r3)) {
                          r4 = new RegExp("^hsla?\\(", "i");
                          r3 = r4.test;
                          r3 = Reflect.apply(r3, r4, [r2]);
                          if (!(r3)) {
                            r0 = void 0;
                            return r0;
                          }
                        }
                      }
                      return r2;
                    }
                    r2 = r1.textMuted;
                    return r2;
                  }
                }
                r2 = r1.danger;
                return r2;
              }
            }
            r2 = r1.warn;
            return r2;
          }
          r2 = r1.success;
          return r2;
        }
        r2 = r1.accent;
        return r2;
      }
      r1 = r1.primary;
      return r1;
    }, env);
  }

  // F13933 · GenuiCard
  function make13933(env) {
    return H.capture(function GenuiCard(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = H.scope(env);
            r16 = r5[0];
            r9 = r5[1];
            r6 = r9[6];
            r1 = void 0;
            r6 = Reflect.apply(r16, r1, [r6]);
            r6 = r6.c;
            r0 = 37;
            r6 = Reflect.apply(r6, r1, [r0]);
            r7 = arg1;
            r12 = r7.node;
            r7 = r9[7];
            r7 = Reflect.apply(r16, r1, [r7]);
            r7 = r7.useRenderNode;
            r11 = Reflect.apply(r7, r1, []);
            r4[0] = r11;
            r7 = r9[9];
            r7 = Reflect.apply(r16, r1, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r1, []);
            r14 = r7.colors;
            r7 = r6[0];
            if (!(r7 === r14)) { block = 172; continue; }
            r8 = r6[1];
            r7 = r12.props;
            r7 = r7.accent;
            if (!(r8 === r7)) { block = 172; continue; }
            r8 = r6[2];
            r7 = r12.props;
            r7 = r7.flat;
            if (!(r8 === r7)) { block = 172; continue; }
            r8 = r6[3];
            r7 = r12.props;
            r7 = r7.tone;
            if (!(r8 === r7)) { block = 172; continue; }
            r7 = r6[4];
            r8 = r6[5];
            r15 = r6[6];
            block = 904; continue;
          case 172:
            r10 = r9[8];
            r10 = Reflect.apply(r16, r1, [r10]);
            r13 = r10.asString;
            r10 = r12.props;
            r10 = r10.tone;
            r17 = Reflect.apply(r13, r1, [r10]);
            r13 = null;
            r2 = r17 == r13;
            r19 = void 0;
            if (r2) { block = 221; continue; }
            r10 = r17.toLowerCase;
            r19 = Reflect.apply(r10, r17, []);
          case 221:
            r10 = r6[7];
            if (!(r10 === r14)) { block = 256; continue; }
            r17 = r6[8];
            r10 = r12.props;
            r10 = r10.accent;
            if (!(r17 === r10)) { block = 256; continue; }
            r10 = r6[9];
            block = 555; continue;
          case 256:
            r17 = r9[8];
            r17 = Reflect.apply(r16, r1, [r17]);
            r18 = r17.asString;
            r17 = r12.props;
            r17 = r17.accent;
            r20 = Reflect.apply(r18, r1, [r17]);
            r17 = void 0;
            if (!r20) { block = 521; continue; }
            r18 = r20.trim;
            r18 = Reflect.apply(r18, r20, []);
            r20 = r18.toLowerCase;
            r21 = Reflect.apply(r20, r18, []);
            r20 = "primary";
            if (r20 === r21) { block = 516; continue; }
            r20 = "accent";
            if (r20 === r21) { block = 509; continue; }
            r20 = "success";
            if (r20 === r21) { block = 501; continue; }
            r20 = "warn";
            if (r20 === r21) { block = 493; continue; }
            r20 = "warning";
            if (r20 === r21) { block = 493; continue; }
            r20 = "danger";
            if (r20 === r21) { block = 485; continue; }
            r20 = "error";
            if (r20 === r21) { block = 485; continue; }
            r20 = "muted";
            if (r20 === r21) { block = 478; continue; }
            r21 = new RegExp("^#[0-9a-f]{3,8}$", "i");
            r20 = r21.test;
            r20 = Reflect.apply(r20, r21, [r18]);
            if (r20) { block = 473; continue; }
            r21 = new RegExp("^rgba?\\(", "i");
            r20 = r21.test;
            r20 = Reflect.apply(r20, r21, [r18]);
            if (r20) { block = 473; continue; }
            r21 = new RegExp("^hsla?\\(", "i");
            r20 = r21.test;
            r20 = Reflect.apply(r20, r21, [r18]);
            r17 = void 0;
            if (!r20) { block = 521; continue; }
          case 473:
            r17 = r18;
            block = 521; continue;
          case 478:
            r17 = r14.textMuted;
            block = 521; continue;
          case 485:
            r17 = r14.danger;
            block = 521; continue;
          case 493:
            r17 = r14.warn;
            block = 521; continue;
          case 501:
            r17 = r14.success;
            block = 521; continue;
          case 509:
            r17 = r14.accent;
            block = 521; continue;
          case 516:
            r17 = r14.primary;
          case 521:
            r0 = 7;
            r6[r0] = r14;
            r18 = r12.props;
            r18 = r18.accent;
            r0 = 8;
            r6[r0] = r18;
            r0 = 9;
            r6[r0] = r17;
            r10 = r17;
          case 555:
            r17 = r9[8];
            r17 = Reflect.apply(r16, r1, [r17]);
            r18 = r17.asBool;
            r17 = r12.props;
            r17 = r17.flat;
            r17 = Reflect.apply(r18, r1, [r17]);
            r18 = "info";
            if (r18 === r19) { block = 769; continue; }
            r18 = "success";
            if (r18 === r19) { block = 724; continue; }
            r18 = "warning";
            if (r18 === r19) { block = 680; continue; }
            r18 = "danger";
            if (r18 === r19) { block = 634; continue; }
            r18 = "error";
            r13 = null;
            if (!(r18 === r19)) { block = 810; continue; }
          case 634:
            r18 = {surface: null, border: null, title: null};
            r19 = r14.errorBg;
            r18.surface = r19;
            r19 = r14.border;
            r18.border = r19;
            r19 = r14.error;
            r18.title = r19;
            r13 = r18;
            block = 810; continue;
          case 680:
            r18 = {surface: null, border: null, title: null};
            r19 = r14.innerBlockBg;
            r18.surface = r19;
            r19 = r14.border;
            r18.border = r19;
            r19 = r14.warn;
            r18.title = r19;
            r13 = r18;
            block = 810; continue;
          case 724:
            r18 = {surface: null, border: null, title: null};
            r19 = r14.successBannerBg;
            r18.surface = r19;
            r19 = r14.successBannerBorder;
            r18.border = r19;
            r19 = r14.successBannerText;
            r18.title = r19;
            r13 = r18;
            block = 810; continue;
          case 769:
            r18 = {surface: null, border: null, title: null};
            r19 = r14.innerBlockBg;
            r18.surface = r19;
            r19 = r14.border;
            r18.border = r19;
            r19 = r14.accent;
            r18.title = r19;
            r13 = r18;
          case 810:
            r2 = true;
            r2 = r17 === r2;
            r0 = 0;
            r6[r0] = r14;
            r17 = r12.props;
            r17 = r17.accent;
            r0 = 1;
            r6[r0] = r17;
            r17 = r12.props;
            r17 = r17.flat;
            r0 = 2;
            r6[r0] = r17;
            r17 = r12.props;
            r17 = r17.tone;
            r0 = 3;
            r6[r0] = r17;
            r0 = 4;
            r6[r0] = r10;
            r0 = 5;
            r6[r0] = r2;
            r0 = 6;
            r6[r0] = r13;
            r15 = r13;
            r8 = r2;
            r7 = r10;
          case 904:
            r13 = r6[10];
            r10 = r12.props;
            r10 = r10.title;
            if (!(r13 === r10)) { block = 928; continue; }
            r13 = r6[11];
            block = 1004; continue;
          case 928:
            r10 = r9[8];
            r10 = Reflect.apply(r16, r1, [r10]);
            r17 = r10.asString;
            r10 = r12.props;
            r10 = r10.title;
            r18 = Reflect.apply(r17, r1, [r10]);
            r2 = null;
            r2 = r18 == r2;
            r10 = void 0;
            if (r2) { block = 977; continue; }
            r17 = r18.trim;
            r10 = Reflect.apply(r17, r18, []);
          case 977:
            r17 = r12.props;
            r17 = r17.title;
            r0 = 10;
            r6[r0] = r17;
            r0 = 11;
            r6[r0] = r10;
            r13 = r10;
          case 1004:
            r17 = r6[12];
            r10 = r12.props;
            r10 = r10.eyebrow;
            if (!(r17 === r10)) { block = 1029; continue; }
            r10 = r6[13];
            block = 1107; continue;
          case 1029:
            r9 = r9[8];
            r9 = Reflect.apply(r16, r1, [r9]);
            r16 = r9.asString;
            r9 = r12.props;
            r9 = r9.eyebrow;
            r17 = Reflect.apply(r16, r1, [r9]);
            r2 = null;
            r2 = r17 == r2;
            r9 = void 0;
            if (r2) { block = 1079; continue; }
            r16 = r17.trim;
            r9 = Reflect.apply(r16, r17, []);
          case 1079:
            r16 = r12.props;
            r16 = r16.eyebrow;
            r0 = 12;
            r6[r0] = r16;
            r0 = 13;
            r6[r0] = r9;
            r10 = r9;
          case 1107:
            r2 = null;
            r3 = r15 == r2;
            r17 = void 0;
            if (r3) { block = 1123; continue; }
            r17 = r15.border;
          case 1123:
            if (!(r17 == r2)) { block = 1141; continue; }
            r9 = r7;
            if (r9) { block = 1138; continue; }
            r9 = r14.border;
          case 1138:
            r17 = r9;
          case 1141:
            r3 = r15 == r2;
            r9 = void 0;
            if (r3) { block = 1155; continue; }
            r9 = r15.surface;
          case 1155:
            if (!(r9 == r2)) { block = 1178; continue; }
            if (r8) { block = 1169; continue; }
            r8 = r14.cardBg;
            block = 1175; continue;
          case 1169:
            r8 = r14.sunkenBg;
          case 1175:
            r9 = r8;
          case 1178:
            r8 = r6[14];
            if (!(r8 === r17)) { block = 1200; continue; }
            r8 = r6[15];
            if (!(r8 === r9)) { block = 1200; continue; }
            r16 = r6[16];
            block = 1238; continue;
          case 1200:
            r8 = {backgroundColor: null, borderColor: null};
            r8.backgroundColor = r9;
            r8.borderColor = r17;
            r0 = 14;
            r6[r0] = r17;
            r0 = 15;
            r6[r0] = r9;
            r0 = 16;
            r6[r0] = r8;
            r16 = r8;
          case 1238:
            r8 = null;
            if (!r7) { block = 1253; continue; }
            r7 = r5[11];
            r8 = r7.cardAccent;
          case 1253:
            r7 = r6[17];
            if (!(r7 === r16)) { block = 1275; continue; }
            r7 = r6[18];
            if (!(r7 === r8)) { block = 1275; continue; }
            r9 = r6[19];
            block = 1324; continue;
          case 1275:
            r7 = r5[11];
            r17 = r7.card;
            r7 = [];
            r7[0] = r17;
            r7[1] = r16;
            r7[2] = r8;
            r0 = 17;
            r6[r0] = r16;
            r0 = 18;
            r6[r0] = r8;
            r0 = 19;
            r6[r0] = r7;
            r9 = r7;
          case 1324:
            r7 = r6[20];
            if (!(r7 === r14)) { block = 1346; continue; }
            r7 = r6[21];
            if (!(r7 === r10)) { block = 1346; continue; }
            r8 = r6[22];
            block = 1450; continue;
          case 1346:
            r7 = null;
            if (!r10) { block = 1426; continue; }
            r16 = r5[5];
            r18 = r16.jsx;
            r16 = r5[4];
            r17 = r16.default;
            r16 = {style: null, children: null};
            r19 = r5[11];
            r20 = r19.eyebrow;
            r19 = [];
            r19[0] = r20;
            r20 = {color: null};
            r21 = r14.textMuted;
            r20.color = r21;
            r19[1] = r20;
            r16.style = r19;
            r16.children = r10;
            r7 = Reflect.apply(r18, r1, [r17, r16]);
          case 1426:
            r0 = 20;
            r6[r0] = r14;
            r0 = 21;
            r6[r0] = r10;
            r0 = 22;
            r6[r0] = r7;
            r8 = r7;
          case 1450:
            r7 = r6[23];
            if (!(r7 === r14)) { block = 1497; continue; }
            r10 = r6[24];
            r3 = r15 == r2;
            r7 = void 0;
            if (r3) { block = 1476; continue; }
            r7 = r15.title;
          case 1476:
            if (!(r10 === r7)) { block = 1497; continue; }
            r7 = r6[25];
            if (!(r7 === r13)) { block = 1497; continue; }
            r7 = r6[26];
            block = 1640; continue;
          case 1497:
            r10 = null;
            if (!r13) { block = 1595; continue; }
            r16 = r5[5];
            r18 = r16.jsx;
            r16 = r5[4];
            r17 = r16.default;
            r16 = r5[11];
            r16 = r16.cardTitle;
            r19 = [];
            r19[0] = r16;
            r3 = r15 == r2;
            r21 = void 0;
            if (r3) { block = 1552; continue; }
            r21 = r15.title;
          case 1552:
            if (!(r21 == r2)) { block = 1561; continue; }
            r21 = r14.text;
          case 1561:
            r16 = {style: null, children: null};
            r20 = {color: null};
            r20.color = r21;
            r19[1] = r20;
            r16.style = r19;
            r16.children = r13;
            r10 = Reflect.apply(r18, r1, [r17, r16]);
          case 1595:
            r0 = 23;
            r6[r0] = r14;
            r2 = r15 == r2;
            r14 = void 0;
            if (r2) { block = 1616; continue; }
            r14 = r15.title;
          case 1616:
            r0 = 24;
            r6[r0] = r14;
            r0 = 25;
            r6[r0] = r13;
            r0 = 26;
            r6[r0] = r10;
            r7 = r10;
          case 1640:
            r13 = r6[27];
            r10 = r12.items;
            if (!(r13 === r10)) { block = 1667; continue; }
            r10 = r6[28];
            if (!(r10 === r11)) { block = 1667; continue; }
            r10 = r6[29];
            block = 1747; continue;
          case 1667:
            r13 = r6[30];
            if (!(r13 === r11)) { block = 1681; continue; }
            r14 = r6[31];
            block = 1703; continue;
          case 1681:
            r4 = make24698(r4);
            r0 = 30;
            r6[r0] = r11;
            r0 = 31;
            r6[r0] = r4;
            r14 = r4;
          case 1703:
            r13 = r12.items;
            r4 = r13.map;
            r4 = Reflect.apply(r4, r13, [r14]);
            r12 = r12.items;
            r0 = 27;
            r6[r0] = r12;
            r0 = 28;
            r6[r0] = r11;
            r0 = 29;
            r6[r0] = r4;
            r10 = r4;
          case 1747:
            r4 = r6[32];
            if (!(r4 === r10)) { block = 1785; continue; }
            r4 = r6[33];
            if (!(r4 === r9)) { block = 1785; continue; }
            r4 = r6[34];
            if (!(r4 === r8)) { block = 1785; continue; }
            r4 = r6[35];
            if (!(r4 === r7)) { block = 1785; continue; }
            r4 = r6[36];
            block = 1877; continue;
          case 1785:
            r11 = r5[5];
            r12 = r11.jsxs;
            r5 = r5[3];
            r11 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r9;
            r13 = [];
            r13[0] = r8;
            r13[1] = r7;
            r13[2] = r10;
            r5.children = r13;
            r5 = Reflect.apply(r12, r1, [r11, r5]);
            r0 = 32;
            r6[r0] = r10;
            r0 = 33;
            r6[r0] = r9;
            r0 = 34;
            r6[r0] = r8;
            r0 = 35;
            r6[r0] = r7;
            r0 = 36;
            r6[r0] = r5;
            r4 = r5;
          case 1877:
            return r4;
        }
      }
    }, env);
  }

  // F13934 · GenuiDivider
  function make13934(env) {
    return H.capture(function GenuiDivider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r7 = r11[0];
            r3 = r11[1];
            r4 = r3[6];
            r1 = void 0;
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.c;
            r0 = 17;
            r5 = Reflect.apply(r4, r1, [r0]);
            r4 = arg1;
            r6 = r4.node;
            r4 = r3[9];
            r4 = Reflect.apply(r7, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r4 = r4.colors;
            r9 = r5[0];
            r8 = r6.props;
            r8 = r8.label;
            if (!(r9 === r8)) { block = 90; continue; }
            r9 = r5[1];
            block = 165; continue;
          case 90:
            r3 = r3[8];
            r3 = Reflect.apply(r7, r1, [r3]);
            r7 = r3.asString;
            r3 = r6.props;
            r3 = r3.label;
            r8 = Reflect.apply(r7, r1, [r3]);
            r2 = null;
            r2 = r8 == r2;
            r3 = void 0;
            if (r2) { block = 139; continue; }
            r7 = r8.trim;
            r3 = Reflect.apply(r7, r8, []);
          case 139:
            r6 = r6.props;
            r6 = r6.label;
            r0 = 0;
            r5[r0] = r6;
            r0 = 1;
            r5[r0] = r3;
            r9 = r3;
          case 165:
            if (r9) { block = 282; continue; }
            r6 = r5[2];
            r3 = r4.border;
            if (!(r6 === r3)) { block = 187; continue; }
            r3 = r5[3];
            block = 280; continue;
          case 187:
            r6 = r11[5];
            r8 = r6.jsx;
            r6 = r11[3];
            r7 = r6.View;
            r6 = {style: null};
            r10 = r11[11];
            r12 = r10.divider;
            r10 = [];
            r10[0] = r12;
            r12 = {backgroundColor: null};
            r13 = r4.border;
            r12.backgroundColor = r13;
            r10[1] = r12;
            r6.style = r10;
            r6 = Reflect.apply(r8, r1, [r7, r6]);
            r7 = r4.border;
            r0 = 2;
            r5[r0] = r7;
            r0 = 3;
            r5[r0] = r6;
            r3 = r6;
          case 280:
            return r3;
          case 282:
            r6 = r5[4];
            r3 = r4.border;
            if (!(r6 === r3)) { block = 301; continue; }
            r8 = r5[5];
            block = 394; continue;
          case 301:
            r3 = r11[5];
            r7 = r3.jsx;
            r3 = r11[3];
            r6 = r3.View;
            r3 = {style: null};
            r10 = r11[11];
            r12 = r10.dividerLine;
            r10 = [];
            r10[0] = r12;
            r12 = {backgroundColor: null};
            r13 = r4.border;
            r12.backgroundColor = r13;
            r10[1] = r12;
            r3.style = r10;
            r3 = Reflect.apply(r7, r1, [r6, r3]);
            r6 = r4.border;
            r0 = 4;
            r5[r0] = r6;
            r0 = 5;
            r5[r0] = r3;
            r8 = r3;
          case 394:
            r6 = r5[6];
            r3 = r4.textMuted;
            if (!(r6 === r3)) { block = 413; continue; }
            r6 = r5[7];
            block = 472; continue;
          case 413:
            r3 = r11[11];
            r7 = r3.dividerText;
            r3 = [];
            r3[0] = r7;
            r7 = {color: null};
            r10 = r4.textMuted;
            r7.color = r10;
            r3[1] = r7;
            r7 = r4.textMuted;
            r0 = 6;
            r5[r0] = r7;
            r0 = 7;
            r5[r0] = r3;
            r6 = r3;
          case 472:
            r3 = r5[8];
            if (!(r3 === r9)) { block = 494; continue; }
            r3 = r5[9];
            if (!(r3 === r6)) { block = 494; continue; }
            r7 = r5[10];
            block = 556; continue;
          case 494:
            r3 = r11[5];
            r12 = r3.jsx;
            r3 = r11[4];
            r10 = r3.default;
            r3 = {style: null, children: null};
            r3.style = r6;
            r3.children = r9;
            r3 = Reflect.apply(r12, r1, [r10, r3]);
            r0 = 8;
            r5[r0] = r9;
            r0 = 9;
            r5[r0] = r6;
            r0 = 10;
            r5[r0] = r3;
            r7 = r3;
          case 556:
            r6 = r5[11];
            r3 = r4.border;
            if (!(r6 === r3)) { block = 575; continue; }
            r6 = r5[12];
            block = 668; continue;
          case 575:
            r3 = r11[5];
            r10 = r3.jsx;
            r3 = r11[3];
            r9 = r3.View;
            r3 = {style: null};
            r12 = r11[11];
            r13 = r12.dividerLine;
            r12 = [];
            r12[0] = r13;
            r13 = {backgroundColor: null};
            r14 = r4.border;
            r13.backgroundColor = r14;
            r12[1] = r13;
            r3.style = r12;
            r3 = Reflect.apply(r10, r1, [r9, r3]);
            r4 = r4.border;
            r0 = 11;
            r5[r0] = r4;
            r0 = 12;
            r5[r0] = r3;
            r6 = r3;
          case 668:
            r3 = r5[13];
            if (!(r3 === r8)) { block = 698; continue; }
            r3 = r5[14];
            if (!(r3 === r7)) { block = 698; continue; }
            r3 = r5[15];
            if (!(r3 === r6)) { block = 698; continue; }
            r3 = r5[16];
            block = 793; continue;
          case 698:
            r4 = r11[5];
            r10 = r4.jsxs;
            r4 = r11[3];
            r9 = r4.View;
            r4 = {style: null, children: null};
            r11 = r11[11];
            r11 = r11.dividerLabeled;
            r4.style = r11;
            r11 = [];
            r11[0] = r8;
            r11[1] = r7;
            r11[2] = r6;
            r4.children = r11;
            r4 = Reflect.apply(r10, r1, [r9, r4]);
            r0 = 13;
            r5[r0] = r8;
            r0 = 14;
            r5[r0] = r7;
            r0 = 15;
            r5[r0] = r6;
            r0 = 16;
            r5[r0] = r4;
            r3 = r4;
          case 793:
            return r3;
        }
      }
    }, env);
  }

  // F13935 · GenuiSpacer
  function make13935(env) {
    return H.capture(function GenuiSpacer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r7 = r4[0];
            r6 = r4[1];
            r3 = r6[6];
            r1 = void 0;
            r3 = Reflect.apply(r7, r1, [r3]);
            r3 = r3.c;
            r0 = 2;
            r5 = Reflect.apply(r3, r1, [r0]);
            r3 = arg1;
            r3 = r3.node;
            r6 = r6[8];
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.asNumber;
            r3 = r3.props;
            r3 = r3.size;
            r3 = Reflect.apply(r6, r1, [r3]);
            if (r3 === r1) { block = 93; continue; }
            r0 = 0;
            if (!(r3 >= r0)) { block = 93; continue; }
            r0 = 64;
            r6 = r3;
            if (r6 <= r0) { block = 97; continue; }
          case 93:
            r6 = r4[7];
          case 97:
            r3 = r5[0];
            if (!(r3 === r6)) { block = 111; continue; }
            r3 = r5[1];
            block = 171; continue;
          case 111:
            r7 = r4[5];
            r8 = r7.jsx;
            r4 = r4[3];
            r7 = r4.View;
            r4 = {style: null};
            r9 = {height: null};
            r9.height = r6;
            r4.style = r9;
            r4 = Reflect.apply(r8, r1, [r7, r4]);
            r0 = 0;
            r5[r0] = r6;
            r0 = 1;
            r5[r0] = r4;
            r3 = r4;
          case 171:
            return r3;
        }
      }
    }, env);
  }

  // F13936 · GenuiHero
  function make13936(env) {
    return H.capture(function GenuiHero(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r20 = r5[0];
            r19 = r5[1];
            r4 = r19[6];
            r1 = void 0;
            r4 = Reflect.apply(r20, r1, [r4]);
            r4 = r4.c;
            r0 = 52;
            r6 = Reflect.apply(r4, r1, [r0]);
            r4 = arg1;
            r18 = r4.node;
            r4 = r19[9];
            r4 = Reflect.apply(r20, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r16 = r4.colors;
            r7 = r6[0];
            r4 = r18.props;
            r4 = r4.title;
            if (!(r7 === r4)) { block = 90; continue; }
            r10 = r6[1];
            block = 165; continue;
          case 90:
            r4 = r19[8];
            r4 = Reflect.apply(r20, r1, [r4]);
            r7 = r4.asString;
            r4 = r18.props;
            r4 = r4.title;
            r8 = Reflect.apply(r7, r1, [r4]);
            r2 = null;
            r2 = r8 == r2;
            r4 = void 0;
            if (r2) { block = 139; continue; }
            r7 = r8.trim;
            r4 = Reflect.apply(r7, r8, []);
          case 139:
            r7 = r18.props;
            r7 = r7.title;
            r0 = 0;
            r6[r0] = r7;
            r0 = 1;
            r6[r0] = r4;
            r10 = r4;
          case 165:
            r7 = r6[2];
            r4 = r18.props;
            r4 = r4.subtitle;
            if (!(r7 === r4)) { block = 190; continue; }
            r15 = r6[3];
            block = 268; continue;
          case 190:
            r4 = r19[8];
            r4 = Reflect.apply(r20, r1, [r4]);
            r7 = r4.asString;
            r4 = r18.props;
            r4 = r4.subtitle;
            r8 = Reflect.apply(r7, r1, [r4]);
            r2 = null;
            r2 = r8 == r2;
            r4 = void 0;
            if (r2) { block = 240; continue; }
            r7 = r8.trim;
            r4 = Reflect.apply(r7, r8, []);
          case 240:
            r7 = r18.props;
            r7 = r7.subtitle;
            r0 = 2;
            r6[r0] = r7;
            r0 = 3;
            r6[r0] = r4;
            r15 = r4;
          case 268:
            r7 = r6[4];
            r4 = r18.props;
            r4 = r4.value;
            if (!(r7 === r4)) { block = 292; continue; }
            r14 = r6[5];
            block = 368; continue;
          case 292:
            r4 = r19[8];
            r4 = Reflect.apply(r20, r1, [r4]);
            r7 = r4.asString;
            r4 = r18.props;
            r4 = r4.value;
            r8 = Reflect.apply(r7, r1, [r4]);
            r2 = null;
            r2 = r8 == r2;
            r4 = void 0;
            if (r2) { block = 341; continue; }
            r7 = r8.trim;
            r4 = Reflect.apply(r7, r8, []);
          case 341:
            r7 = r18.props;
            r7 = r7.value;
            r0 = 4;
            r6[r0] = r7;
            r0 = 5;
            r6[r0] = r4;
            r14 = r4;
          case 368:
            r7 = r6[6];
            r4 = r18.props;
            r4 = r4.label;
            if (!(r7 === r4)) { block = 392; continue; }
            r13 = r6[7];
            block = 468; continue;
          case 392:
            r4 = r19[8];
            r4 = Reflect.apply(r20, r1, [r4]);
            r7 = r4.asString;
            r4 = r18.props;
            r4 = r4.label;
            r8 = Reflect.apply(r7, r1, [r4]);
            r2 = null;
            r2 = r8 == r2;
            r4 = void 0;
            if (r2) { block = 441; continue; }
            r7 = r8.trim;
            r4 = Reflect.apply(r7, r8, []);
          case 441:
            r7 = r18.props;
            r7 = r7.label;
            r0 = 6;
            r6[r0] = r7;
            r0 = 7;
            r6[r0] = r4;
            r13 = r4;
          case 468:
            r7 = r6[8];
            r4 = r18.props;
            r4 = r4.eyebrow;
            if (!(r7 === r4)) { block = 493; continue; }
            r7 = r6[9];
            block = 571; continue;
          case 493:
            r4 = r19[8];
            r4 = Reflect.apply(r20, r1, [r4]);
            r8 = r4.asString;
            r4 = r18.props;
            r4 = r4.eyebrow;
            r9 = Reflect.apply(r8, r1, [r4]);
            r2 = null;
            r2 = r9 == r2;
            r4 = void 0;
            if (r2) { block = 543; continue; }
            r8 = r9.trim;
            r4 = Reflect.apply(r8, r9, []);
          case 543:
            r8 = r18.props;
            r8 = r8.eyebrow;
            r0 = 8;
            r6[r0] = r8;
            r0 = 9;
            r6[r0] = r4;
            r7 = r4;
          case 571:
            r8 = r6[10];
            r4 = r16.danger;
            if (!(r8 === r4)) { block = 667; continue; }
            r8 = r6[11];
            r4 = r16.success;
            if (!(r8 === r4)) { block = 667; continue; }
            r8 = r6[12];
            r4 = r16.textSecondary;
            if (!(r8 === r4)) { block = 667; continue; }
            r8 = r6[13];
            r4 = r18.props;
            r4 = r4.delta;
            if (!(r8 === r4)) { block = 667; continue; }
            r8 = r6[14];
            r4 = r18.props;
            r4 = r4.spark;
            if (!(r8 === r4)) { block = 667; continue; }
            r17 = r6[15];
            r11 = r6[16];
            r12 = r6[17];
            block = 1026; continue;
          case 667:
            r4 = r19[8];
            r4 = Reflect.apply(r20, r1, [r4]);
            r8 = r4.asString;
            r4 = r18.props;
            r4 = r4.delta;
            r9 = Reflect.apply(r8, r1, [r4]);
            r2 = null;
            r3 = r9 == r2;
            r4 = void 0;
            if (r3) { block = 717; continue; }
            r8 = r9.trim;
            r4 = Reflect.apply(r8, r9, []);
          case 717:
            r9 = r6[18];
            r8 = r18.props;
            r8 = r8.spark;
            if (!(r9 === r8)) { block = 742; continue; }
            r8 = r6[19];
            block = 847; continue;
          case 742:
            r9 = globalThis;
            r22 = H.globalValue("Array");
            r21 = r22.isArray;
            r9 = r18.props;
            r9 = r9.spark;
            r9 = Reflect.apply(r21, r22, [r9]);
            if (r9) { block = 780; continue; }
            r9 = [];
            block = 819; continue;
          case 780:
            r21 = r18.props;
            r23 = r21.spark;
            r22 = r23.map;
            r21 = r5[9];
            r23 = Reflect.apply(r22, r23, [r21]);
            r22 = r23.filter;
            r21 = r5[8];
            r9 = Reflect.apply(r22, r23, [r21]);
          case 819:
            r21 = r18.props;
            r21 = r21.spark;
            r0 = 18;
            r6[r0] = r21;
            r0 = 19;
            r6[r0] = r9;
            r8 = r9;
          case 847:
            r3 = r4 == r2;
            r9 = void 0;
            if (r3) { block = 870; continue; }
            r22 = r4.startsWith;
            r21 = "-";
            r9 = Reflect.apply(r22, r4, [r21]);
          case 870:
            if (r9) { block = 916; continue; }
            r2 = r4 == r2;
            r9 = void 0;
            if (r2) { block = 898; continue; }
            r22 = r4.startsWith;
            r21 = "+";
            r9 = Reflect.apply(r22, r4, [r21]);
          case 898:
            if (r9) { block = 908; continue; }
            r9 = r16.textSecondary;
            block = 914; continue;
          case 908:
            r9 = r16.success;
          case 914:
            block = 922; continue;
          case 916:
            r9 = r16.danger;
          case 922:
            r21 = r16.danger;
            r0 = 10;
            r6[r0] = r21;
            r21 = r16.success;
            r0 = 11;
            r6[r0] = r21;
            r21 = r16.textSecondary;
            r0 = 12;
            r6[r0] = r21;
            r21 = r18.props;
            r21 = r21.delta;
            r0 = 13;
            r6[r0] = r21;
            r18 = r18.props;
            r18 = r18.spark;
            r0 = 14;
            r6[r0] = r18;
            r0 = 15;
            r6[r0] = r4;
            r0 = 16;
            r6[r0] = r8;
            r0 = 17;
            r6[r0] = r9;
            r12 = r9;
            r11 = r8;
            r17 = r4;
          case 1026:
            r8 = r6[20];
            r4 = r16.border;
            if (!(r8 === r4)) { block = 1059; continue; }
            r8 = r6[21];
            r4 = r16.sunkenBg;
            if (!(r8 === r4)) { block = 1059; continue; }
            r9 = r6[22];
            block = 1141; continue;
          case 1059:
            r4 = r5[11];
            r8 = r4.hero;
            r4 = [];
            r4[0] = r8;
            r8 = {backgroundColor: null, borderColor: null};
            r18 = r16.sunkenBg;
            r8.backgroundColor = r18;
            r18 = r16.border;
            r8.borderColor = r18;
            r4[1] = r8;
            r8 = r16.border;
            r0 = 20;
            r6[r0] = r8;
            r8 = r16.sunkenBg;
            r0 = 21;
            r6[r0] = r8;
            r0 = 22;
            r6[r0] = r4;
            r9 = r4;
          case 1141:
            r8 = r6[23];
            r4 = r16.textMuted;
            if (!(r8 === r4)) { block = 1168; continue; }
            r4 = r6[24];
            if (!(r4 === r7)) { block = 1168; continue; }
            r8 = r6[25];
            block = 1277; continue;
          case 1168:
            r4 = null;
            if (!r7) { block = 1248; continue; }
            r18 = r5[5];
            r22 = r18.jsx;
            r18 = r5[4];
            r21 = r18.default;
            r18 = {style: null, children: null};
            r23 = r5[11];
            r24 = r23.eyebrow;
            r23 = [];
            r23[0] = r24;
            r24 = {color: null};
            r25 = r16.textMuted;
            r24.color = r25;
            r23[1] = r24;
            r18.style = r23;
            r18.children = r7;
            r4 = Reflect.apply(r22, r1, [r21, r18]);
          case 1248:
            r18 = r16.textMuted;
            r0 = 23;
            r6[r0] = r18;
            r0 = 24;
            r6[r0] = r7;
            r0 = 25;
            r6[r0] = r4;
            r8 = r4;
          case 1277:
            r7 = r6[26];
            r4 = r16.text;
            if (!(r7 === r4)) { block = 1304; continue; }
            r4 = r6[27];
            if (!(r4 === r14)) { block = 1304; continue; }
            r7 = r6[28];
            block = 1376; continue;
          case 1304:
            r4 = null;
            if (!r14) { block = 1347; continue; }
            r18 = r5[5];
            r22 = r18.jsx;
            r21 = r5[10];
            r18 = {value: null, color: null};
            r18.value = r14;
            r23 = r16.text;
            r18.color = r23;
            r4 = Reflect.apply(r22, r1, [r21, r18]);
          case 1347:
            r18 = r16.text;
            r0 = 26;
            r6[r0] = r18;
            r0 = 27;
            r6[r0] = r14;
            r0 = 28;
            r6[r0] = r4;
            r7 = r4;
          case 1376:
            r14 = r6[29];
            r4 = r16.textSecondary;
            if (!(r14 === r4)) { block = 1403; continue; }
            r4 = r6[30];
            if (!(r4 === r13)) { block = 1403; continue; }
            r14 = r6[31];
            block = 1512; continue;
          case 1403:
            r4 = null;
            if (!r13) { block = 1483; continue; }
            r18 = r5[5];
            r22 = r18.jsx;
            r18 = r5[4];
            r21 = r18.default;
            r18 = {style: null, children: null};
            r23 = r5[11];
            r24 = r23.heroLabel;
            r23 = [];
            r23[0] = r24;
            r24 = {color: null};
            r25 = r16.textSecondary;
            r24.color = r25;
            r23[1] = r24;
            r18.style = r23;
            r18.children = r13;
            r4 = Reflect.apply(r22, r1, [r21, r18]);
          case 1483:
            r18 = r16.textSecondary;
            r0 = 29;
            r6[r0] = r18;
            r0 = 30;
            r6[r0] = r13;
            r0 = 31;
            r6[r0] = r4;
            r14 = r4;
          case 1512:
            r4 = r6[32];
            if (!(r4 === r17)) { block = 1534; continue; }
            r4 = r6[33];
            if (!(r4 === r12)) { block = 1534; continue; }
            r13 = r6[34];
            block = 1633; continue;
          case 1534:
            r4 = null;
            if (!r17) { block = 1609; continue; }
            r18 = r5[5];
            r22 = r18.jsx;
            r18 = r5[4];
            r21 = r18.default;
            r18 = {style: null, children: null};
            r23 = r5[11];
            r24 = r23.heroDelta;
            r23 = [];
            r23[0] = r24;
            r24 = {color: null};
            r24.color = r12;
            r23[1] = r24;
            r18.style = r23;
            r18.children = r17;
            r4 = Reflect.apply(r22, r1, [r21, r18]);
          case 1609:
            r0 = 32;
            r6[r0] = r17;
            r0 = 33;
            r6[r0] = r12;
            r0 = 34;
            r6[r0] = r4;
            r13 = r4;
          case 1633:
            r12 = r6[35];
            r4 = r16.accent;
            if (!(r12 === r4)) { block = 1663; continue; }
            r4 = r6[36];
            if (!(r4 === r11)) { block = 1663; continue; }
            r12 = r6[37];
            block = 1806; continue;
          case 1663:
            r4 = r11.length;
            r0 = 2;
            r2 = r4 >= r0;
            r4 = null;
            if (!r2) { block = 1777; continue; }
            r22 = r5[5];
            r21 = r22.jsx;
            r17 = r5[3];
            r18 = r17.View;
            r17 = {style: null, children: null};
            r23 = r5[11];
            r23 = r23.heroSpark;
            r17.style = r23;
            r24 = r22.jsx;
            r22 = r19[11];
            r22 = Reflect.apply(r20, r1, [r22]);
            r23 = r22.GenuiSparkline;
            r22 = {data: null, color: null, height: 28};
            r22.data = r11;
            r25 = r16.accent;
            r22.color = r25;
            r22 = Reflect.apply(r24, r1, [r23, r22]);
            r17.children = r22;
            r4 = Reflect.apply(r21, r1, [r18, r17]);
          case 1777:
            r17 = r16.accent;
            r0 = 35;
            r6[r0] = r17;
            r0 = 36;
            r6[r0] = r11;
            r0 = 37;
            r6[r0] = r4;
            r12 = r4;
          case 1806:
            r11 = r6[38];
            r4 = r16.text;
            if (!(r11 === r4)) { block = 1833; continue; }
            r4 = r6[39];
            if (!(r4 === r10)) { block = 1833; continue; }
            r11 = r6[40];
            block = 1942; continue;
          case 1833:
            r4 = null;
            if (!r10) { block = 1913; continue; }
            r17 = r5[5];
            r21 = r17.jsx;
            r17 = r5[4];
            r18 = r17.default;
            r17 = {style: null, children: null};
            r22 = r5[11];
            r23 = r22.heroTitle;
            r22 = [];
            r22[0] = r23;
            r23 = {color: null};
            r24 = r16.text;
            r23.color = r24;
            r22[1] = r23;
            r17.style = r22;
            r17.children = r10;
            r4 = Reflect.apply(r21, r1, [r18, r17]);
          case 1913:
            r16 = r16.text;
            r0 = 38;
            r6[r0] = r16;
            r0 = 39;
            r6[r0] = r10;
            r0 = 40;
            r6[r0] = r4;
            r11 = r4;
          case 1942:
            r4 = r6[41];
            if (!(r4 === r15)) { block = 1956; continue; }
            r10 = r6[42];
            block = 2066; continue;
          case 1956:
            r4 = null;
            if (!r15) { block = 2049; continue; }
            r21 = r5[5];
            r18 = r21.jsx;
            r16 = r5[3];
            r17 = r16.View;
            r16 = {style: null, children: null};
            r22 = r5[11];
            r22 = r22.heroSubtitle;
            r16.style = r22;
            r21 = r21.jsx;
            r19 = r19[12];
            r19 = Reflect.apply(r20, r1, [r19]);
            r20 = r19.GenuiRichText;
            r19 = {content: null, size: 14};
            r19.content = r15;
            r19 = Reflect.apply(r21, r1, [r20, r19]);
            r16.children = r19;
            r4 = Reflect.apply(r18, r1, [r17, r16]);
          case 2049:
            r0 = 41;
            r6[r0] = r15;
            r0 = 42;
            r6[r0] = r4;
            r10 = r4;
          case 2066:
            r4 = r6[43];
            if (!(r4 === r14)) { block = 2139; continue; }
            r4 = r6[44];
            if (!(r4 === r13)) { block = 2139; continue; }
            r4 = r6[45];
            if (!(r4 === r12)) { block = 2139; continue; }
            r4 = r6[46];
            if (!(r4 === r11)) { block = 2139; continue; }
            r4 = r6[47];
            if (!(r4 === r10)) { block = 2139; continue; }
            r4 = r6[48];
            if (!(r4 === r9)) { block = 2139; continue; }
            r4 = r6[49];
            if (!(r4 === r8)) { block = 2139; continue; }
            r4 = r6[50];
            if (!(r4 === r7)) { block = 2139; continue; }
            r4 = r6[51];
            block = 2275; continue;
          case 2139:
            r15 = r5[5];
            r16 = r15.jsxs;
            r5 = r5[3];
            r15 = r5.View;
            r5 = {style: null, children: null};
            r5.style = r9;
            r17 = [];
            r17[0] = r8;
            r17[1] = r7;
            r17[2] = r14;
            r17[3] = r13;
            r17[4] = r12;
            r17[5] = r11;
            r17[6] = r10;
            r5.children = r17;
            r5 = Reflect.apply(r16, r1, [r15, r5]);
            r0 = 43;
            r6[r0] = r14;
            r0 = 44;
            r6[r0] = r13;
            r0 = 45;
            r6[r0] = r12;
            r0 = 46;
            r6[r0] = r11;
            r0 = 47;
            r6[r0] = r10;
            r0 = 48;
            r6[r0] = r9;
            r0 = 49;
            r6[r0] = r8;
            r0 = 50;
            r6[r0] = r7;
            r0 = 51;
            r6[r0] = r5;
            r4 = r5;
          case 2275:
            return r4;
        }
      }
    }, env);
  }

  // F13937 · _temp2
  function make13937(env) {
    return H.capture(function _temp2(arg1) {
      return arg1 !== void 0;
    }, env);
  }

  // F13938 · _temp
  function make13938(env) {
    return H.capture(function _temp(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_asNumber = value4.asNumber;
      return get_asNumber(arg1);
    }, env);
  }

  // F13939 · splitMetricValue
  function make13939(env) {
    return H.capture(function splitMetricValue(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = arg1;
      r5 = new RegExp("^([^\\d-]*)(-?\\d[\\d,]*(?:\\.\\d+)?)(.*)$", "");
      r4 = r5.exec;
      r3 = r6.trim;
      r3 = Reflect.apply(r3, r6, []);
      r4 = Reflect.apply(r4, r5, [r3]);
      if (!(r4)) {
        r2 = null;
        return r2;
      }
      r6 = r4[2];
      r3 = globalThis;
      r7 = H.globalValue("Number");
      r9 = r6.replace;
      r8 = "";
      r5 = new RegExp(",", "g");
      r5 = Reflect.apply(r9, r6, [r5, r8]);
      r2 = void 0;
      r7 = Reflect.apply(r7, r2, [r5]);
      r5 = H.globalValue("Number");
      r3 = r5.isFinite;
      r3 = Reflect.apply(r3, r5, [r7]);
      if (!(r3)) {
        r2 = null;
        return r2;
      }
      r5 = r6.indexOf;
      r3 = ".";
      r5 = Reflect.apply(r5, r6, [r3]);
      r3 = {prefix: null, target: null, suffix: null, decimals: null, grouped: null};
      r8 = r4[1];
      r3.prefix = r8;
      r3.target = r7;
      r4 = r4[3];
      r3.suffix = r4;
      r0 = 0;
      r2 = r5 >= r0;
      if (r2) {
        r4 = r6.length;
        r4 = r4 - r5;
        r1 = 1;
        r0 = r4 - r1;
      }
      r3.decimals = r0;
      r5 = r6.includes;
      r4 = ",";
      r4 = Reflect.apply(r5, r6, [r4]);
      r3.grouped = r4;
      return r3;
    }, env);
  }

  // F13940 · HeroValue
  function make13940(env) {
    return H.capture(function HeroValue(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r4 = arg1;
            r10 = r11[0];
            r5 = r11[1];
            r6 = r5[6];
            r2 = void 0;
            r6 = Reflect.apply(r10, r2, [r6]);
            r6 = r6.c;
            r0 = 18;
            r6 = Reflect.apply(r6, r2, [r0]);
            r9 = r4.value;
            r12 = r4.color;
            r4 = r6[0];
            if (!(r4 === r9)) { block = 65; continue; }
            r7 = r6[1];
            block = 287; continue;
          case 65:
            r13 = new RegExp("^([^\\d-]*)(-?\\d[\\d,]*(?:\\.\\d+)?)(.*)$", "");
            r8 = r13.exec;
            r4 = r9.trim;
            r4 = Reflect.apply(r4, r9, []);
            r13 = Reflect.apply(r8, r13, [r4]);
            r4 = null;
            if (!r13) { block = 271; continue; }
            r15 = r13[2];
            r8 = globalThis;
            r16 = H.globalValue("Number");
            r18 = r15.replace;
            r17 = "";
            r14 = new RegExp(",", "g");
            r14 = Reflect.apply(r18, r15, [r14, r17]);
            r16 = Reflect.apply(r16, r2, [r14]);
            r14 = H.globalValue("Number");
            r8 = r14.isFinite;
            r8 = Reflect.apply(r8, r14, [r16]);
            r4 = null;
            if (!r8) { block = 271; continue; }
            r14 = r15.indexOf;
            r8 = ".";
            r14 = Reflect.apply(r14, r15, [r8]);
            r8 = {prefix: null, target: null, suffix: null, decimals: null, grouped: null};
            r17 = r13[1];
            r8.prefix = r17;
            r8.target = r16;
            r13 = r13[3];
            r8.suffix = r13;
            r0 = 0;
            r3 = r14 >= r0;
            if (!r3) { block = 244; continue; }
            r13 = r15.length;
            r13 = r13 - r14;
            r1 = 1;
            r0 = r13 - r1;
          case 244:
            r8.decimals = r0;
            r14 = r15.includes;
            r13 = ",";
            r13 = Reflect.apply(r14, r15, [r13]);
            r8.grouped = r13;
            r4 = r8;
          case 271:
            r0 = 0;
            r6[r0] = r9;
            r0 = 1;
            r6[r0] = r4;
            r7 = r4;
          case 287:
            if (r7) { block = 446; continue; }
            r4 = r6[2];
            if (!(r4 === r12)) { block = 307; continue; }
            r13 = r6[3];
            block = 356; continue;
          case 307:
            r4 = r11[11];
            r8 = r4.heroValue;
            r4 = [];
            r4[0] = r8;
            r8 = {color: null};
            r8.color = r12;
            r4[1] = r8;
            r0 = 2;
            r6[r0] = r12;
            r0 = 3;
            r6[r0] = r4;
            r13 = r4;
          case 356:
            r4 = r6[4];
            if (!(r4 === r13)) { block = 378; continue; }
            r4 = r6[5];
            if (!(r4 === r9)) { block = 378; continue; }
            r4 = r6[6];
            block = 444; continue;
          case 378:
            r8 = r11[5];
            r15 = r8.jsx;
            r8 = r11[4];
            r14 = r8.default;
            r8 = {scaleFont: false, style: null, children: null};
            r8.style = r13;
            r8.children = r9;
            r8 = Reflect.apply(r15, r2, [r14, r8]);
            r0 = 4;
            r6[r0] = r13;
            r0 = 5;
            r6[r0] = r9;
            r0 = 6;
            r6[r0] = r8;
            r4 = r8;
          case 444:
            return r4;
          case 446:
            r4 = H.scope(null);
            r13 = r7.prefix;
            r4[0] = r13;
            r8 = r7.suffix;
            r4[1] = r8;
            r15 = r7.decimals;
            r4[2] = r15;
            r14 = r7.grouped;
            r4[3] = r14;
            r7 = r7.target;
            r9 = r6[7];
            if (!(r9 === r15)) { block = 535; continue; }
            r9 = r6[8];
            if (!(r9 === r14)) { block = 535; continue; }
            r9 = r6[9];
            if (!(r9 === r13)) { block = 535; continue; }
            r9 = r6[10];
            if (!(r9 === r8)) { block = 535; continue; }
            r9 = r6[11];
            block = 578; continue;
          case 535:
            r4 = make24699(r4);
            r0 = 7;
            r6[r0] = r15;
            r0 = 8;
            r6[r0] = r14;
            r0 = 9;
            r6[r0] = r13;
            r0 = 10;
            r6[r0] = r8;
            r0 = 11;
            r6[r0] = r4;
            r9 = r4;
          case 578:
            r4 = r6[12];
            if (!(r4 === r12)) { block = 592; continue; }
            r8 = r6[13];
            block = 641; continue;
          case 592:
            r4 = r11[11];
            r13 = r4.heroValue;
            r4 = [];
            r4[0] = r13;
            r13 = {color: null};
            r13.color = r12;
            r4[1] = r13;
            r0 = 12;
            r6[r0] = r12;
            r0 = 13;
            r6[r0] = r4;
            r8 = r4;
          case 641:
            r4 = r6[14];
            if (!(r4 === r9)) { block = 671; continue; }
            r4 = r6[15];
            if (!(r4 === r8)) { block = 671; continue; }
            r4 = r6[16];
            if (!(r4 === r7)) { block = 671; continue; }
            r4 = r6[17];
            block = 754; continue;
          case 671:
            r11 = r11[5];
            r11 = r11.jsx;
            r5 = r5[13];
            r5 = Reflect.apply(r10, r2, [r5]);
            r10 = r5.CountUpText;
            r5 = {animateOnMount: true, value: null, format: null, style: null};
            r5.value = r7;
            r5.format = r9;
            r5.style = r8;
            r5 = Reflect.apply(r11, r2, [r10, r5]);
            r0 = 14;
            r6[r0] = r9;
            r0 = 15;
            r6[r0] = r8;
            r0 = 16;
            r6[r0] = r7;
            r0 = 17;
            r6[r0] = r5;
            r4 = r5;
          case 754:
            return r4;
        }
      }
    }, env);
  }

  // F24694 · _t
  function make24694(env) {
    return H.capture(function _t(arg1) {
      const get_p = env.p;
      const value = get_p[5];
      const get_jsx = value.jsx;
      const value2 = get_p[2];
      const get_default = value2.default;
      const get_Fragment = get_default.Fragment;
      const value3 = {children: null};
      const value4 = env[0];
      const value5 = value4(arg1);
      value3.children = value5;
      const get_key = arg1.key;
      return get_jsx(get_Fragment, value3, get_key);
    }, env);
  }

  // F24695 · _t2
  function make24695(env) {
    return H.capture(function _t2(arg1) {
      const get_p = env.p;
      const value = get_p[5];
      const get_jsx = value.jsx;
      const value2 = get_p[2];
      const get_default = value2.default;
      const get_Fragment = get_default.Fragment;
      const value3 = {children: null};
      const value4 = env[0];
      const value5 = value4(arg1);
      value3.children = value5;
      const get_key = arg1.key;
      return get_jsx(get_Fragment, value3, get_key);
    }, env);
  }

  // F24696 · t2
  function make24696(env) {
    return H.capture(function t2(arg1) {
      const value = env[1];
      const get_report = value.report;
      const global_Math = H.globalValue("Math");
      const get_round = global_Math.round;
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_width = get_layout.width;
      const value2 = Reflect.apply(get_round, global_Math, [get_width]);
      Reflect.apply(get_report, value, [value2]);
      return void 0;
    }, env);
  }

  // F24697 · _t4
  function make24697(env) {
    return H.capture(function _t4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r8 = env;
      r4 = arg1;
      r6 = globalThis;
      r10 = H.globalValue("Math");
      r9 = r10.max;
      r13 = H.globalValue("Math");
      r11 = r13.min;
      r12 = r8[3];
      r5 = env.p;
      r14 = r5[0];
      r7 = r5[1];
      r7 = r7[8];
      r2 = void 0;
      r7 = Reflect.apply(r14, r2, [r7]);
      r14 = r7.asNumber;
      r7 = r4.props;
      r7 = r7.span;
      r7 = Reflect.apply(r14, r2, [r7]);
      r3 = null;
      if (!(!(r7 == r3))) {
        r7 = 1;
      }
      r7 = Reflect.apply(r11, r13, [r12, r7]);
      r0 = 1;
      r10 = Reflect.apply(r9, r10, [r0, r7]);
      r3 = r8[4];
      if (!(r3)) {
        r9 = {flexBasis: null};
        r11 = H.globalValue("Math");
        r7 = r11.round;
        r1 = 100;
        r1 = r1 / r12;
        r12 = Reflect.apply(r7, r11, [r1]);
        r6 = H.globalValue("HermesInternal");
        r11 = r6.concat;
        r7 = "%";
        r6 = "";
        r6 = Reflect.apply(r11, r6, [r12, r7]);
        r9.flexBasis = r6;
      } else {
        r6 = {width: null};
        r1 = r3 * r10;
        r7 = r8[2];
        r0 = r10 - r0;
        r0 = r7 * r0;
        r0 = r1 + r0;
        r6.width = r0;
        r9 = r6;
      }
      r6 = r5[5];
      r7 = r6.jsx;
      r5 = r5[3];
      r6 = r5.View;
      r5 = {style: null, children: null};
      r5.style = r9;
      r8 = r8[0];
      r8 = Reflect.apply(r8, r2, [r4]);
      r5.children = r8;
      r4 = r4.key;
      r4 = Reflect.apply(r7, r2, [r6, r5, r4]);
      return r4;
    }, env);
  }

  // F24698 · _t6
  function make24698(env) {
    return H.capture(function _t6(arg1) {
      const get_p = env.p;
      const value = get_p[5];
      const get_jsx = value.jsx;
      const value2 = get_p[2];
      const get_default = value2.default;
      const get_Fragment = get_default.Fragment;
      const value3 = {children: null};
      const value4 = env[0];
      const value5 = value4(arg1);
      value3.children = value5;
      const get_key = arg1.key;
      return get_jsx(get_Fragment, value3, get_key);
    }, env);
  }

  // F24699 · t2
  function make24699(env) {
    return H.capture(function t2(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      r3 = env;
      r6 = arg1;
      r5 = r6.toFixed;
      r4 = r3[2];
      r5 = Reflect.apply(r5, r6, [r4]);
      r4 = r5.split;
      r10 = ".";
      r6 = Reflect.apply(r4, r5, [r10]);
      r5 = r6;
      r4 = H.begin(r5);
      r6 = r5;
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r7 = r4;
      r1 = void 0;
      r0 = r7 === r1;
      r7 = void 0;
      if (!(r0)) {
        r7 = r6;
      }
      r9 = void 0;
      if (!(r0)) {
        step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
        r6 = r4;
        r2 = r6 === r1;
        r9 = void 0;
        r0 = r2;
        if (!(r2)) {
          r9 = r5;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r4, false);
      }
      r4 = r3[3];
      r8 = r7;
      if (r4) {
        r6 = r7.replace;
        r5 = ",";
        r4 = new RegExp("\\B(?=(\\d{3})+(?!\\d))", "g");
        r8 = Reflect.apply(r6, r7, [r4, r5]);
      }
      r7 = r3[0];
      r6 = "";
      r5 = r6;
      if (r9) {
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r4 = r4.concat;
        r5 = Reflect.apply(r4, r10, [r9]);
      }
      r11 = r3[1];
      r3 = globalThis;
      r3 = H.globalValue("HermesInternal");
      r3 = r3.concat;
      r15 = r6;
      r14 = r7;
      r13 = r8;
      r12 = r5;
      r3 = Reflect.apply(r3, r15, [r14, r13, r12, r11]);
      return r3;
    }, env);
  }

  return make1991(void 0);
};
