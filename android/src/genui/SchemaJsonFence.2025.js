// Metro 2025 · SchemaJsonFence
module.exports = function(H) {
  // F2026
  function make2026(env) {
    return H.capture(function module2025(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make14352(scope);
      scope[9] = make14353(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.SchemaJsonFence = make14351(scope);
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
      scope[6] = 560;
      scope[7] = 120;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {wrap: null, frame: null, web: null, loading: null, loadingText: null, card: null, head: null, text: null, toggle: null, toggleText: null, source: null};
      const value11 = {rowGap: 4};
      value10.wrap = value11;
      const value12 = {borderWidth: null, borderRadius: 12, borderCurve: "continuous", overflow: "hidden"};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value12.borderWidth = get_hairlineWidth;
      value10.frame = value12;
      const value13 = {flex: 1, backgroundColor: "transparent"};
      value10.web = value13;
      const value14 = {};
      const get_StyleSheet3 = imported3.StyleSheet;
      const get_absoluteFill = get_StyleSheet3.absoluteFill;
      H.spread(value14, get_absoluteFill);
      H.own(value14, "alignItems", "center");
      H.own(value14, "justifyContent", "center");
      value10.loading = value14;
      const value15 = {fontSize: 12};
      value10.loadingText = value15;
      const value16 = {borderWidth: null, borderRadius: 12, borderCurve: "continuous", paddingHorizontal: 12, paddingVertical: 10, gap: 6};
      const get_StyleSheet4 = imported3.StyleSheet;
      const get_hairlineWidth2 = get_StyleSheet4.hairlineWidth;
      value16.borderWidth = get_hairlineWidth2;
      value10.card = value16;
      const value17 = {flexDirection: "row", alignItems: "flex-start", gap: 6};
      value10.head = value17;
      const value18 = {flex: 1, fontSize: 13, lineHeight: 19};
      value10.text = value18;
      const value19 = {flexDirection: "row", alignItems: "center", gap: 3, alignSelf: "flex-start"};
      value10.toggle = value19;
      const value20 = {fontSize: 13, lineHeight: 19};
      value10.toggleText = value20;
      const value21 = {marginTop: 4};
      value10.source = value21;
      const value22 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[10] = value22;
      return void 0;
    }, env);
  }

  // F14351 · SchemaJsonFence
  function make14351(env) {
    return H.capture(function SchemaJsonFence(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r11 = H.scope(env);
            r8 = arg1;
            r19 = r5[0];
            r4 = r5[1];
            r6 = r4[7];
            r1 = void 0;
            r6 = Reflect.apply(r19, r1, [r6]);
            r6 = r6.c;
            r0 = 38;
            r6 = Reflect.apply(r6, r1, [r0]);
            r9 = r8.source;
            r7 = r8.theme;
            r18 = r8.generating;
            r21 = r8.onAction;
            r11[0] = r21;
            r8 = r4[8];
            r8 = Reflect.apply(r19, r1, [r8]);
            r8 = r8.useT;
            r15 = Reflect.apply(r8, r1, []);
            r8 = r4[9];
            r8 = Reflect.apply(r19, r1, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r1, []);
            r16 = r8.colors;
            r14 = r8.mode;
            r8 = r5[2];
            r10 = r8.useState;
            r12 = "idle";
            r10 = Reflect.apply(r10, r1, [r12]);
            r20 = r10;
            r13 = H.begin(r20);
            r10 = r20;
            step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
            r10 = r13;
            r2 = r10 === r1;
            r10 = void 0;
            if (r2) { block = 160; continue; }
            r10 = r17;
          case 160:
            r17 = void 0;
            if (r2) { block = 190; continue; }
            step = H.next(r13); if (step) { r20 = step.value; } else { r13 = r20 = void 0; };
            r22 = r13;
            r3 = r22 === r1;
            r17 = void 0;
            r2 = r3;
            if (r3) { block = 190; continue; }
            r17 = r20;
            r2 = r3;
          case 190:
            r11[1] = r17;
            if (r2) { block = 200; continue; }
            H.close(r13, false);
          case 200:
            r8 = r8.useState;
            r2 = r5[7];
            r13 = Reflect.apply(r8, r1, [r2]);
            r20 = r13;
            r8 = H.begin(r20);
            r13 = r20;
            step = H.next(r8); if (step) { r13 = step.value; } else { r8 = r13 = void 0; };
            r17 = r8;
            r2 = r17 === r1;
            r17 = void 0;
            if (r2) { block = 242; continue; }
            r17 = r13;
          case 242:
            r13 = void 0;
            if (r2) { block = 272; continue; }
            step = H.next(r8); if (step) { r20 = step.value; } else { r8 = r20 = void 0; };
            r22 = r8;
            r3 = r22 === r1;
            r13 = void 0;
            r2 = r3;
            if (r3) { block = 272; continue; }
            r13 = r20;
            r2 = r3;
          case 272:
            r11[2] = r13;
            if (r2) { block = 282; continue; }
            H.close(r8, false);
          case 282:
            r8 = r6[0];
            if (!(r8 === r16)) { block = 304; continue; }
            r8 = r6[1];
            if (!(r8 === r14)) { block = 304; continue; }
            r8 = r6[2];
            block = 348; continue;
          case 304:
            r13 = r4[10];
            r13 = Reflect.apply(r19, r1, [r13]);
            r13 = r13.schemaPageTokens;
            r13 = Reflect.apply(r13, r1, [r16, r14]);
            r0 = 0;
            r6[r0] = r16;
            r0 = 1;
            r6[r0] = r14;
            r0 = 2;
            r6[r0] = r13;
            r8 = r13;
          case 348:
            r13 = globalThis;
            r14 = H.globalValue("Boolean");
            r18 = Reflect.apply(r14, r1, [r18]);
            r14 = r6[3];
            if (!(r14 === r9)) { block = 391; continue; }
            r14 = r6[4];
            if (!(r14 === r18)) { block = 391; continue; }
            r14 = r6[5];
            if (!(r14 === r8)) { block = 391; continue; }
            r20 = r6[6];
            block = 483; continue;
          case 391:
            r14 = r4[11];
            r14 = Reflect.apply(r19, r1, [r14]);
            r22 = r14.schemaPageHtml;
            r14 = {content: null, generating: null, tokens: null, runtime: null};
            r14.content = r9;
            r14.generating = r18;
            r14.tokens = r8;
            r23 = r4[6];
            r23 = Reflect.apply(r19, r1, [r23]);
            r23 = r23.GENUI_SCHEMA_SOURCE;
            r14.runtime = r23;
            r14 = Reflect.apply(r22, r1, [r14]);
            r0 = 3;
            r6[r0] = r9;
            r0 = 4;
            r6[r0] = r18;
            r0 = 5;
            r6[r0] = r8;
            r0 = 6;
            r6[r0] = r14;
            r20 = r14;
          case 483:
            r14 = r6[7];
            if (!(r14 === r21)) { block = 497; continue; }
            r18 = r6[8];
            block = 519; continue;
          case 497:
            r14 = make25102(r11);
            r0 = 7;
            r6[r0] = r21;
            r0 = 8;
            r6[r0] = r14;
            r18 = r14;
          case 519:
            r21 = r6[9];
            r23 = H.globalValue("Symbol");
            r14 = r23.for;
            r22 = "react.memo_cache_sentinel";
            r14 = Reflect.apply(r14, r23, [r22]);
            if (r21 === r14) { block = 553; continue; }
            r21 = r6[9];
            block = 568; continue;
          case 553:
            r14 = make25103(r11);
            r0 = 9;
            r6[r0] = r14;
            r21 = r14;
          case 568:
            r2 = r10 === r12;
            if (r2) { block = 1433; continue; }
            r12 = "failed";
            if (r10 === r12) { block = 1433; continue; }
            r3 = r5[6];
            r3 = r17 >= r3;
            r14 = r6[16];
            r12 = r16.border;
            if (!(r14 === r12)) { block = 624; continue; }
            r12 = r6[17];
            if (!(r12 === r17)) { block = 624; continue; }
            r12 = r6[18];
            block = 694; continue;
          case 624:
            r14 = r5[10];
            r23 = r14.frame;
            r14 = [];
            r14[0] = r23;
            r23 = {borderColor: null, height: null};
            r24 = r16.border;
            r23.borderColor = r24;
            r23.height = r17;
            r14[1] = r23;
            r23 = r16.border;
            r0 = 16;
            r6[r0] = r23;
            r0 = 17;
            r6[r0] = r17;
            r0 = 18;
            r6[r0] = r14;
            r12 = r14;
          case 694:
            r14 = r6[19];
            if (!(r14 === r20)) { block = 708; continue; }
            r17 = r6[20];
            block = 735; continue;
          case 708:
            r14 = {html: null};
            r14.html = r20;
            r0 = 19;
            r6[r0] = r20;
            r0 = 20;
            r6[r0] = r14;
            r17 = r14;
          case 735:
            r14 = r6[21];
            r20 = H.globalValue("Symbol");
            r13 = r20.for;
            r13 = Reflect.apply(r13, r20, [r22]);
            if (r14 === r13) { block = 765; continue; }
            r22 = r6[21];
            block = 785; continue;
          case 765:
            r13 = ["*"];
            r0 = 21;
            r6[r0] = r13;
            r22 = r13;
          case 785:
            r14 = r6[22];
            r13 = r8.background;
            if (!(r14 === r13)) { block = 805; continue; }
            r13 = r6[23];
            block = 866; continue;
          case 805:
            r14 = r5[10];
            r20 = r14.web;
            r14 = [];
            r14[0] = r20;
            r20 = {backgroundColor: null};
            r23 = r8.background;
            r20.backgroundColor = r23;
            r14[1] = r20;
            r20 = r8.background;
            r0 = 22;
            r6[r0] = r20;
            r0 = 23;
            r6[r0] = r14;
            r13 = r14;
          case 866:
            r14 = r6[24];
            if (!(r14 === r18)) { block = 904; continue; }
            r14 = r6[25];
            if (!(r14 === r3)) { block = 904; continue; }
            r14 = r6[26];
            if (!(r14 === r17)) { block = 904; continue; }
            r14 = r6[27];
            if (!(r14 === r13)) { block = 904; continue; }
            r14 = r6[28];
            block = 1010; continue;
          case 904:
            r20 = r5[5];
            r20 = r20.jsx;
            r4 = r4[12];
            r4 = Reflect.apply(r19, r1, [r4]);
            r19 = r4.WebView;
            r4 = {source: null, originWhitelist: null, javaScriptEnabled: true, domStorageEnabled: false, setSupportMultipleWindows: false, scrollEnabled: null, overScrollMode: "never", showsVerticalScrollIndicator: false, showsHorizontalScrollIndicator: false, onMessage: null, onError: null, onHttpError: null, style: null};
            r4.source = r17;
            r4.originWhitelist = r22;
            r4.scrollEnabled = r3;
            r4.onMessage = r18;
            r4.onError = r21;
            r4.onHttpError = r21;
            r4.style = r13;
            r4 = Reflect.apply(r20, r1, [r19, r4]);
            r0 = 24;
            r6[r0] = r18;
            r0 = 25;
            r6[r0] = r3;
            r0 = 26;
            r6[r0] = r17;
            r0 = 27;
            r6[r0] = r13;
            r0 = 28;
            r6[r0] = r4;
            r14 = r4;
          case 1010:
            r13 = r6[29];
            r4 = r16.textMuted;
            if (!(r13 === r4)) { block = 1062; continue; }
            r4 = r6[30];
            if (!(r4 === r10)) { block = 1062; continue; }
            r4 = r6[31];
            if (!(r4 === r15)) { block = 1062; continue; }
            r13 = r6[32];
            r4 = r8.background;
            if (!(r13 === r4)) { block = 1062; continue; }
            r13 = r6[33];
            block = 1280; continue;
          case 1062:
            r17 = "loading";
            r4 = null;
            if (!(r10 === r17)) { block = 1231; continue; }
            r20 = r5[5];
            r19 = r20.jsx;
            r17 = r5[3];
            r18 = r17.View;
            r17 = {pointerEvents: "none", style: null, children: null};
            r23 = r5[10];
            r22 = r23.loading;
            r21 = [];
            r21[0] = r22;
            r22 = {backgroundColor: null};
            r24 = r8.background;
            r22.backgroundColor = r24;
            r21[1] = r22;
            r17.style = r21;
            r22 = r20.jsx;
            r20 = r5[4];
            r21 = r20.default;
            r20 = {style: null, children: null};
            r24 = r23.loadingText;
            r23 = [];
            r23[0] = r24;
            r24 = {color: null};
            r25 = r16.textMuted;
            r24.color = r25;
            r23[1] = r24;
            r20.style = r23;
            r23 = "genui.schemaJsonLoading";
            r23 = Reflect.apply(r15, r1, [r23]);
            r20.children = r23;
            r20 = Reflect.apply(r22, r1, [r21, r20]);
            r17.children = r20;
            r4 = Reflect.apply(r19, r1, [r18, r17]);
          case 1231:
            r16 = r16.textMuted;
            r0 = 29;
            r6[r0] = r16;
            r0 = 30;
            r6[r0] = r10;
            r0 = 31;
            r6[r0] = r15;
            r8 = r8.background;
            r0 = 32;
            r6[r0] = r8;
            r0 = 33;
            r6[r0] = r4;
            r13 = r4;
          case 1280:
            r4 = r6[34];
            if (!(r4 === r14)) { block = 1310; continue; }
            r4 = r6[35];
            if (!(r4 === r13)) { block = 1310; continue; }
            r4 = r6[36];
            if (!(r4 === r12)) { block = 1310; continue; }
            r4 = r6[37];
            block = 1431; continue;
          case 1310:
            r18 = r5[5];
            r16 = r18.jsx;
            r17 = r5[3];
            r15 = r17.View;
            r8 = {style: null, children: null};
            r19 = r5[10];
            r19 = r19.wrap;
            r8.style = r19;
            r19 = r18.jsxs;
            r18 = r17.View;
            r17 = {style: null, children: null};
            r17.style = r12;
            r20 = [];
            r20[0] = r14;
            r20[1] = r13;
            r17.children = r20;
            r17 = Reflect.apply(r19, r1, [r18, r17]);
            r8.children = r17;
            r8 = Reflect.apply(r16, r1, [r15, r8]);
            r0 = 34;
            r6[r0] = r14;
            r0 = 35;
            r6[r0] = r13;
            r0 = 36;
            r6[r0] = r12;
            r0 = 37;
            r6[r0] = r8;
            r4 = r8;
          case 1431:
            return r4;
          case 1433:
            r4 = r6[10];
            if (!(r4 === r10)) { block = 1447; continue; }
            r8 = r6[11];
            block = 1474; continue;
          case 1447:
            r4 = void 0;
            if (!r2) { block = 1457; continue; }
            r4 = make25104(r11);
          case 1457:
            r0 = 10;
            r6[r0] = r10;
            r0 = 11;
            r6[r0] = r4;
            r8 = r4;
          case 1474:
            r4 = r6[12];
            if (!(r4 === r9)) { block = 1504; continue; }
            r4 = r6[13];
            if (!(r4 === r8)) { block = 1504; continue; }
            r4 = r6[14];
            if (!(r4 === r7)) { block = 1504; continue; }
            r4 = r6[15];
            block = 1576; continue;
          case 1504:
            r10 = r5[5];
            r11 = r10.jsx;
            r10 = r5[8];
            r5 = {source: null, theme: null, onRun: null};
            r5.source = r9;
            r5.theme = r7;
            r5.onRun = r8;
            r5 = Reflect.apply(r11, r1, [r10, r5]);
            r0 = 12;
            r6[r0] = r9;
            r0 = 13;
            r6[r0] = r8;
            r0 = 14;
            r6[r0] = r7;
            r0 = 15;
            r6[r0] = r5;
            r4 = r5;
          case 1576:
            return r4;
        }
      }
    }, env);
  }

  // F14352 · SchemaJsonFallback
  function make14352(env) {
    return H.capture(function SchemaJsonFallback(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = arg1;
            r20 = r6[0];
            r19 = r6[1];
            r7 = r19[7];
            r2 = void 0;
            r7 = Reflect.apply(r20, r2, [r7]);
            r7 = r7.c;
            r0 = 53;
            r7 = Reflect.apply(r7, r2, [r0]);
            r14 = r5.source;
            r13 = r5.theme;
            r16 = r5.onRun;
            r5 = r19[8];
            r5 = Reflect.apply(r20, r2, [r5]);
            r5 = r5.useT;
            r9 = Reflect.apply(r5, r2, []);
            r5 = r19[9];
            r5 = Reflect.apply(r20, r2, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r2, []);
            r10 = r5.colors;
            r5 = r6[2];
            r5 = r5.useState;
            r3 = false;
            r11 = Reflect.apply(r5, r2, [r3]);
            r5 = r11;
            r8 = H.begin(r5);
            r11 = r5;
            step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
            r12 = r8;
            r3 = r12 === r2;
            r15 = void 0;
            if (r3) { block = 140; continue; }
            r15 = r11;
          case 140:
            r11 = void 0;
            if (r3) { block = 170; continue; }
            step = H.next(r8); if (step) { r5 = step.value; } else { r8 = r5 = void 0; };
            r12 = r8;
            r4 = r12 === r2;
            r11 = void 0;
            r3 = r4;
            if (r4) { block = 170; continue; }
            r11 = r5;
            r3 = r4;
          case 170:
            r5 = H.scope(env);
            r5[0] = r11;
            if (r3) { block = 183; continue; }
            H.close(r8, false);
          case 183:
            r11 = r7[0];
            r8 = r10.border;
            if (!(r11 === r8)) { block = 202; continue; }
            r12 = r7[1];
            block = 259; continue;
          case 202:
            r8 = r6[10];
            r11 = r8.card;
            r8 = [];
            r8[0] = r11;
            r11 = {borderColor: null};
            r17 = r10.border;
            r11.borderColor = r17;
            r8[1] = r11;
            r11 = r10.border;
            r0 = 0;
            r7[r0] = r11;
            r0 = 1;
            r7[r0] = r8;
            r12 = r8;
          case 259:
            r11 = r7[2];
            r8 = r10.textMuted;
            if (!(r11 === r8)) { block = 278; continue; }
            r17 = r7[3];
            block = 349; continue;
          case 278:
            r8 = r6[5];
            r18 = r8.jsx;
            r8 = r19[13];
            r8 = Reflect.apply(r20, r2, [r8]);
            r11 = r8.IconInfoOutline16;
            r8 = {size: 14, color: null};
            r21 = r10.textMuted;
            r8.color = r21;
            r8 = Reflect.apply(r18, r2, [r11, r8]);
            r11 = r10.textMuted;
            r0 = 2;
            r7[r0] = r11;
            r0 = 3;
            r7[r0] = r8;
            r17 = r8;
          case 349:
            r11 = r7[4];
            r8 = r10.textMuted;
            if (!(r11 === r8)) { block = 368; continue; }
            r18 = r7[5];
            block = 426; continue;
          case 368:
            r8 = r6[10];
            r11 = r8.text;
            r8 = [];
            r8[0] = r11;
            r11 = {color: null};
            r21 = r10.textMuted;
            r11.color = r21;
            r8[1] = r11;
            r10 = r10.textMuted;
            r0 = 4;
            r7[r0] = r10;
            r0 = 5;
            r7[r0] = r8;
            r18 = r8;
          case 426:
            r8 = r7[6];
            if (!(r8 === r9)) { block = 440; continue; }
            r10 = r7[7];
            block = 466; continue;
          case 440:
            r8 = "genui.schemaJsonDesktopOnly";
            r8 = Reflect.apply(r9, r2, [r8]);
            r0 = 6;
            r7[r0] = r9;
            r0 = 7;
            r7[r0] = r8;
            r10 = r8;
          case 466:
            r8 = r7[8];
            if (!(r8 === r18)) { block = 488; continue; }
            r8 = r7[9];
            if (!(r8 === r10)) { block = 488; continue; }
            r11 = r7[10];
            block = 550; continue;
          case 488:
            r8 = r6[5];
            r22 = r8.jsx;
            r8 = r6[4];
            r21 = r8.default;
            r8 = {style: null, children: null};
            r8.style = r18;
            r8.children = r10;
            r8 = Reflect.apply(r22, r2, [r21, r8]);
            r0 = 8;
            r7[r0] = r18;
            r0 = 9;
            r7[r0] = r10;
            r0 = 10;
            r7[r0] = r8;
            r11 = r8;
          case 550:
            r8 = r7[11];
            if (!(r8 === r17)) { block = 572; continue; }
            r8 = r7[12];
            if (!(r8 === r11)) { block = 572; continue; }
            r8 = r7[13];
            block = 656; continue;
          case 572:
            r10 = r6[5];
            r21 = r10.jsxs;
            r10 = r6[3];
            r18 = r10.View;
            r10 = {style: null, children: null};
            r22 = r6[10];
            r22 = r22.head;
            r10.style = r22;
            r22 = [];
            r22[0] = r17;
            r22[1] = r11;
            r10.children = r22;
            r10 = Reflect.apply(r21, r2, [r18, r10]);
            r0 = 11;
            r7[r0] = r17;
            r0 = 12;
            r7[r0] = r11;
            r0 = 13;
            r7[r0] = r10;
            r8 = r10;
          case 656:
            r11 = r7[14];
            r10 = globalThis;
            r18 = H.globalValue("Symbol");
            r17 = r18.for;
            r10 = "react.memo_cache_sentinel";
            r10 = Reflect.apply(r17, r18, [r10]);
            if (r11 === r10) { block = 696; continue; }
            r25 = r7[14];
            r24 = r7[15];
            block = 731; continue;
          case 696:
            r5 = make25105(r5);
            r10 = {top: 6, bottom: 6, left: 8, right: 8};
            r0 = 14;
            r7[r0] = r5;
            r0 = 15;
            r7[r0] = r10;
            r24 = r10;
            r25 = r5;
          case 731:
            r5 = r7[16];
            if (!(r5 === r15)) { block = 745; continue; }
            r10 = r7[17];
            block = 772; continue;
          case 745:
            r5 = {expanded: null};
            r5.expanded = r15;
            r0 = 16;
            r7[r0] = r15;
            r0 = 17;
            r7[r0] = r5;
            r10 = r5;
          case 772:
            r17 = "genui.showSource";
            r11 = r17;
            if (!r15) { block = 786; continue; }
            r11 = "genui.hideSource";
          case 786:
            r5 = r7[18];
            if (!(r5 === r9)) { block = 808; continue; }
            r5 = r7[19];
            if (!(r5 === r11)) { block = 808; continue; }
            r21 = r7[20];
            block = 837; continue;
          case 808:
            r5 = Reflect.apply(r9, r2, [r11]);
            r0 = 18;
            r7[r0] = r9;
            r0 = 19;
            r7[r0] = r11;
            r0 = 20;
            r7[r0] = r5;
            r21 = r5;
          case 837:
            r1 = 0;
            if (!r15) { block = 845; continue; }
            r1 = 90;
          case 845:
            r11 = r7[21];
            r5 = r13.link;
            if (!(r11 === r5)) { block = 865; continue; }
            r11 = r7[22];
            block = 934; continue;
          case 865:
            r5 = r6[5];
            r22 = r5.jsx;
            r5 = r19[13];
            r5 = Reflect.apply(r20, r2, [r5]);
            r18 = r5.IconChevronRightOutline14;
            r5 = {size: 12, color: null};
            r23 = r13.link;
            r5.color = r23;
            r5 = Reflect.apply(r22, r2, [r18, r5]);
            r18 = r13.link;
            r0 = 21;
            r7[r0] = r18;
            r0 = 22;
            r7[r0] = r5;
            r11 = r5;
          case 934:
            r5 = r7[23];
            if (!(r5 === r1)) { block = 956; continue; }
            r5 = r7[24];
            if (!(r5 === r11)) { block = 956; continue; }
            r18 = r7[25];
            block = 1024; continue;
          case 956:
            r5 = r6[5];
            r23 = r5.jsx;
            r5 = r19[14];
            r5 = Reflect.apply(r20, r2, [r5]);
            r22 = r5.SpringRotate;
            r5 = {degrees: null, children: null};
            r5.degrees = r1;
            r5.children = r11;
            r5 = Reflect.apply(r23, r2, [r22, r5]);
            r0 = 23;
            r7[r0] = r1;
            r0 = 24;
            r7[r0] = r11;
            r0 = 25;
            r7[r0] = r5;
            r18 = r5;
          case 1024:
            r11 = r7[26];
            r5 = r13.link;
            if (!(r11 === r5)) { block = 1044; continue; }
            r22 = r7[27];
            block = 1105; continue;
          case 1044:
            r5 = r6[10];
            r11 = r5.toggleText;
            r5 = [];
            r5[0] = r11;
            r11 = {color: null};
            r23 = r13.link;
            r11.color = r23;
            r5[1] = r11;
            r11 = r13.link;
            r0 = 26;
            r7[r0] = r11;
            r0 = 27;
            r7[r0] = r5;
            r22 = r5;
          case 1105:
            if (!r15) { block = 1112; continue; }
            r17 = "genui.hideSource";
          case 1112:
            r5 = r7[28];
            if (!(r5 === r9)) { block = 1134; continue; }
            r5 = r7[29];
            if (!(r5 === r17)) { block = 1134; continue; }
            r11 = r7[30];
            block = 1163; continue;
          case 1134:
            r5 = Reflect.apply(r9, r2, [r17]);
            r0 = 28;
            r7[r0] = r9;
            r0 = 29;
            r7[r0] = r17;
            r0 = 30;
            r7[r0] = r5;
            r11 = r5;
          case 1163:
            r5 = r7[31];
            if (!(r5 === r22)) { block = 1185; continue; }
            r5 = r7[32];
            if (!(r5 === r11)) { block = 1185; continue; }
            r17 = r7[33];
            block = 1247; continue;
          case 1185:
            r5 = r6[5];
            r26 = r5.jsx;
            r5 = r6[4];
            r23 = r5.default;
            r5 = {style: null, children: null};
            r5.style = r22;
            r5.children = r11;
            r5 = Reflect.apply(r26, r2, [r23, r5]);
            r0 = 31;
            r7[r0] = r22;
            r0 = 32;
            r7[r0] = r11;
            r0 = 33;
            r7[r0] = r5;
            r17 = r5;
          case 1247:
            r5 = r7[34];
            if (!(r5 === r21)) { block = 1285; continue; }
            r5 = r7[35];
            if (!(r5 === r18)) { block = 1285; continue; }
            r5 = r7[36];
            if (!(r5 === r17)) { block = 1285; continue; }
            r5 = r7[37];
            if (!(r5 === r10)) { block = 1285; continue; }
            r11 = r7[38];
            block = 1404; continue;
          case 1285:
            r5 = r6[5];
            r23 = r5.jsxs;
            r5 = r6[3];
            r22 = r5.TouchableOpacity;
            r5 = {onPress: null, hitSlop: null, style: null, accessibilityRole: "button", accessibilityState: null, accessibilityLabel: null, children: null};
            r5.onPress = r25;
            r5.hitSlop = r24;
            r24 = r6[10];
            r24 = r24.toggle;
            r5.style = r24;
            r5.accessibilityState = r10;
            r5.accessibilityLabel = r21;
            r24 = [];
            r24[0] = r18;
            r24[1] = r17;
            r5.children = r24;
            r5 = Reflect.apply(r23, r2, [r22, r5]);
            r0 = 34;
            r7[r0] = r21;
            r0 = 35;
            r7[r0] = r18;
            r0 = 36;
            r7[r0] = r17;
            r0 = 37;
            r7[r0] = r10;
            r0 = 38;
            r7[r0] = r5;
            r11 = r5;
          case 1404:
            r5 = r7[39];
            if (!(r5 === r16)) { block = 1443; continue; }
            r5 = r7[40];
            if (!(r5 === r9)) { block = 1443; continue; }
            r10 = r7[41];
            r5 = r13.link;
            if (!(r10 === r5)) { block = 1443; continue; }
            r10 = r7[42];
            block = 1645; continue;
          case 1443:
            r5 = null;
            if (!r16) { block = 1608; continue; }
            r22 = r6[5];
            r21 = r22.jsx;
            r17 = r6[3];
            r18 = r17.TouchableOpacity;
            r17 = {onPress: null, hitSlop: null, style: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r17.onPress = r16;
            r23 = {top: 6, bottom: 6, left: 8, right: 8};
            r17.hitSlop = r23;
            r26 = r6[10];
            r23 = r26.toggle;
            r17.style = r23;
            r25 = "genui.schemaJsonRun";
            r23 = Reflect.apply(r9, r2, [r25]);
            r17.accessibilityLabel = r23;
            r24 = r22.jsx;
            r22 = r6[4];
            r23 = r22.default;
            r22 = {style: null, children: null};
            r27 = r26.toggleText;
            r26 = [];
            r26[0] = r27;
            r27 = {color: null};
            r28 = r13.link;
            r27.color = r28;
            r26[1] = r27;
            r22.style = r26;
            r25 = Reflect.apply(r9, r2, [r25]);
            r22.children = r25;
            r22 = Reflect.apply(r24, r2, [r23, r22]);
            r17.children = r22;
            r5 = Reflect.apply(r21, r2, [r18, r17]);
          case 1608:
            r0 = 39;
            r7[r0] = r16;
            r0 = 40;
            r7[r0] = r9;
            r9 = r13.link;
            r0 = 41;
            r7[r0] = r9;
            r0 = 42;
            r7[r0] = r5;
            r10 = r5;
          case 1645:
            r5 = r7[43];
            if (!(r5 === r15)) { block = 1678; continue; }
            r5 = r7[44];
            if (!(r5 === r14)) { block = 1678; continue; }
            r5 = r7[45];
            if (!(r5 === r13)) { block = 1678; continue; }
            r9 = r7[46];
            block = 1805; continue;
          case 1678:
            r5 = null;
            if (!r15) { block = 1774; continue; }
            r21 = r6[5];
            r18 = r21.jsx;
            r16 = r6[3];
            r17 = r16.View;
            r16 = {style: null, children: null};
            r22 = r6[10];
            r22 = r22.source;
            r16.style = r22;
            r21 = r21.jsx;
            r19 = r19[15];
            r19 = Reflect.apply(r20, r2, [r19]);
            r20 = r19.PlainCodeBlock;
            r19 = {text: null, lang: "json", theme: null};
            r19.text = r14;
            r19.theme = r13;
            r19 = Reflect.apply(r21, r2, [r20, r19]);
            r16.children = r19;
            r5 = Reflect.apply(r18, r2, [r17, r16]);
          case 1774:
            r0 = 43;
            r7[r0] = r15;
            r0 = 44;
            r7[r0] = r14;
            r0 = 45;
            r7[r0] = r13;
            r0 = 46;
            r7[r0] = r5;
            r9 = r5;
          case 1805:
            r5 = r7[47];
            if (!(r5 === r12)) { block = 1851; continue; }
            r5 = r7[48];
            if (!(r5 === r11)) { block = 1851; continue; }
            r5 = r7[49];
            if (!(r5 === r10)) { block = 1851; continue; }
            r5 = r7[50];
            if (!(r5 === r9)) { block = 1851; continue; }
            r5 = r7[51];
            if (!(r5 === r8)) { block = 1851; continue; }
            r5 = r7[52];
            block = 1954; continue;
          case 1851:
            r13 = r6[5];
            r14 = r13.jsxs;
            r6 = r6[3];
            r13 = r6.View;
            r6 = {style: null, children: null};
            r6.style = r12;
            r15 = [];
            r15[0] = r8;
            r15[1] = r11;
            r15[2] = r10;
            r15[3] = r9;
            r6.children = r15;
            r6 = Reflect.apply(r14, r2, [r13, r6]);
            r0 = 47;
            r7[r0] = r12;
            r0 = 48;
            r7[r0] = r11;
            r0 = 49;
            r7[r0] = r10;
            r0 = 50;
            r7[r0] = r9;
            r0 = 51;
            r7[r0] = r8;
            r0 = 52;
            r7[r0] = r6;
            r5 = r6;
          case 1954:
            return r5;
        }
      }
    }, env);
  }

  // F14353 · _temp
  function make14353(env) {
    return H.capture(function _temp(arg1) {
      return !arg1;
    }, env);
  }

  // F25102 · t4
  function make25102(env) {
    return H.capture(function t4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r5 = void 0;
              handler = 396;
              r1 = arg1;
              r3 = globalThis;
              r4 = H.globalValue("JSON");
              r2 = r4.parse;
              r1 = r1.nativeEvent;
              r1 = r1.data;
              r5 = Reflect.apply(r2, r4, [r1]);
              handler = -1;
              r1 = env;
              r2 = r5;
              r4 = r2.type;
              r2 = "ready";
              if (r4 === r2) { block = 385; continue; }
              r4 = r5;
              r6 = r4.type;
              r4 = "dead";
              if (r6 === r4) { block = 370; continue; }
              r4 = r5;
              r6 = r4.type;
              r4 = "height";
              if (r6 === r4) { block = 289; continue; }
              r4 = r5;
              r6 = r4.type;
              r4 = "action";
              if (r6 === r4) { block = 113; continue; }
              return r0;
            case 113:
              handler = -1;
              r6 = r1[0];
              if (r6) { block = 122; continue; }
              return r0;
            case 122:
              handler = -1;
              r4 = r5;
              r4 = r4.name;
              r8 = "continueChat";
              if (!(typeof r4 === "string")) { block = 152; continue; }
              r4 = r5;
              r8 = r4.name;
            case 152:
              handler = -1;
              r4 = r5;
              r4 = r4.params;
              if (!r4) { block = 181; continue; }
              r4 = r5;
              r4 = r4.params;
              if (typeof r4 === "object") { block = 185; continue; }
            case 181:
              handler = -1;
              r4 = {};
              block = 194; continue;
            case 185:
              handler = -1;
              r7 = r5;
              r4 = r7.params;
            case 194:
              handler = -1;
              r7 = {};
              r12 = r7;
              r11 = r4;
              r4 = H.spread(r12, r11);
              r4 = r5;
              r4 = r4.state;
              if (!r4) { block = 233; continue; }
              r4 = r5;
              r4 = r4.state;
              if (typeof r4 === "object") { block = 237; continue; }
            case 233:
              handler = -1;
              r4 = {};
              block = 258; continue;
            case 237:
              handler = -1;
              r9 = {state: null};
              r10 = r5;
              r10 = r10.state;
              r9.state = r10;
              r4 = r9;
            case 258:
              handler = -1;
              r12 = r7;
              r11 = r4;
              r4 = H.spread(r12, r11);
              r4 = {action: null, payload: null};
              r4.action = r8;
              r4.payload = r7;
              r4 = Reflect.apply(r6, r0, [r4]);
              return r0;
            case 289:
              handler = -1;
              r4 = r5;
              r6 = r4.height;
              r4 = 0;
              r7 = 0;
              if (!(typeof r6 === "number")) { block = 331; continue; }
              r6 = r5;
              r6 = r6.height;
              r6 = r6 > r4;
              r7 = 0;
              if (!r6) { block = 331; continue; }
              r7 = r5.height;
            case 331:
              handler = -1;
              if (!(r7 > r4)) { block = 368; continue; }
              r4 = r1[2];
              r6 = H.globalValue("Math");
              r5 = r6.min;
              r3 = env.p;
              r3 = r3[6];
              r3 = Reflect.apply(r5, r6, [r7, r3]);
              r3 = Reflect.apply(r4, r0, [r3]);
            case 368:
              handler = -1;
              return r0;
            case 370:
              handler = -1;
              r4 = r1[1];
              r3 = "failed";
              r3 = Reflect.apply(r4, r0, [r3]);
              return r0;
            case 385:
              handler = -1;
              r1 = r1[1];
              r1 = Reflect.apply(r1, r0, [r2]);
              return r0;
            case 396:
              handler = -1;
              r1 = caught;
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

  // F25103 · t5
  function make25103(env) {
    return H.capture(function t5() {
      const value = env[1];
      return value("failed");
    }, env);
  }

  // F25104
  function make25104(env) {
    return H.capture(function fn25104() {
      const value = env[1];
      return value("loading");
    }, env);
  }

  // F25105 · t7
  function make25105(env) {
    return H.capture(function t7() {
      const value = env[0];
      const get_p = env.p;
      const value2 = get_p[9];
      return value(value2);
    }, env);
  }

  return make2026(void 0);
};
