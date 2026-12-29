// Metro 2306 · ViewportTab
module.exports = function(H) {
  // F2307
  function make2307(env) {
    return H.capture(function module2306(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[7] = make16192(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make16191(scope);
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
      const value10 = [];
      const value11 = {key: "phone", labelKey: "browser.devtools.viewport.presetPhone"};
      value10[0] = value11;
      const value12 = {key: "tablet", labelKey: "browser.devtools.viewport.presetTablet"};
      value10[1] = value12;
      const value13 = {key: "desktop", labelKey: "browser.devtools.viewport.presetDesktop"};
      value10[2] = value13;
      scope[6] = value10;
      return void 0;
    }, env);
  }

  // F16191 · ViewportTab
  function make16191(env) {
    return H.capture(function ViewportTab(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, r55;
      var r56, r57, r58, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r29 = H.scope(env);
            r5 = arg1;
            r16 = r6[0];
            r15 = r6[1];
            r7 = r15[6];
            r1 = void 0;
            r7 = Reflect.apply(r16, r1, [r7]);
            r7 = r7.c;
            r0 = 132;
            r7 = Reflect.apply(r7, r1, [r0]);
            r37 = r5.viewport;
            r14 = r5.onViewportChange;
            r29[0] = r14;
            r5 = r15[7];
            r5 = Reflect.apply(r16, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r9 = r5.colors;
            r5 = r15[8];
            r5 = Reflect.apply(r16, r1, [r5]);
            r5 = r5.useT;
            r13 = Reflect.apply(r5, r1, []);
            r29[1] = r13;
            r5 = r15[9];
            r5 = Reflect.apply(r16, r1, [r5]);
            r5 = r5.useDevToolsData;
            r42 = Reflect.apply(r5, r1, []);
            r29[2] = r42;
            r10 = r6[2];
            r5 = r10.useState;
            r3 = null;
            r5 = Reflect.apply(r5, r1, [r3]);
            r12 = r5;
            r8 = H.begin(r12);
            r5 = r12;
            step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
            r5 = r8;
            r2 = r5 === r1;
            r5 = void 0;
            if (r2) { block = 169; continue; }
            r5 = r11;
          case 169:
            r11 = void 0;
            if (r2) { block = 199; continue; }
            step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
            r17 = r8;
            r4 = r17 === r1;
            r11 = void 0;
            r2 = r4;
            if (r4) { block = 199; continue; }
            r11 = r12;
            r2 = r4;
          case 199:
            r29[3] = r11;
            if (r2) { block = 209; continue; }
            H.close(r8, false);
          case 209:
            r12 = r7[0];
            r8 = globalThis;
            r17 = H.globalValue("Symbol");
            r11 = r17.for;
            r26 = "react.memo_cache_sentinel";
            r11 = Reflect.apply(r11, r17, [r26]);
            if (r12 === r11) { block = 249; continue; }
            r17 = r7[0];
            r12 = r7[1];
            block = 277; continue;
          case 249:
            r11 = make26619(r29);
            r18 = [];
            r0 = 0;
            r7[r0] = r11;
            r0 = 1;
            r7[r0] = r18;
            r12 = r18;
            r17 = r11;
          case 277:
            r11 = r10.useEffect;
            r11 = Reflect.apply(r11, r1, [r17, r12]);
            r12 = r7[2];
            r11 = r42.pageReady;
            if (!(r12 === r11)) { block = 308; continue; }
            r12 = r7[3];
            block = 336; continue;
          case 308:
            r11 = make26620(r29);
            r17 = r42.pageReady;
            r0 = 2;
            r7[r0] = r17;
            r0 = 3;
            r7[r0] = r11;
            r12 = r11;
          case 336:
            r17 = r7[4];
            r11 = r42.docAt;
            if (!(r17 === r11)) { block = 370; continue; }
            r17 = r7[5];
            r11 = r42.pageReady;
            if (!(r17 === r11)) { block = 370; continue; }
            r11 = r7[6];
            block = 430; continue;
          case 370:
            r18 = r42.docAt;
            r17 = [];
            r17[0] = r18;
            r18 = r42.pageReady;
            r17[1] = r18;
            r18 = r42.docAt;
            r0 = 4;
            r7[r0] = r18;
            r18 = r42.pageReady;
            r0 = 5;
            r7[r0] = r18;
            r0 = 6;
            r7[r0] = r17;
            r11 = r17;
          case 430:
            r10 = r10.useEffect;
            r10 = Reflect.apply(r10, r1, [r12, r11]);
            if (!(r37 == r3)) { block = 448; continue; }
            r37 = r5;
          case 448:
            if (!(r37 == r3)) { block = 458; continue; }
            r37 = "phone";
          case 458:
            r29[4] = r37;
            r10 = r7[7];
            r5 = r9.text;
            if (!(r10 === r5)) { block = 587; continue; }
            r10 = r7[8];
            r5 = r9.textMuted;
            if (!(r10 === r5)) { block = 587; continue; }
            r5 = r7[9];
            if (!(r5 === r37)) { block = 587; continue; }
            r10 = r7[10];
            r5 = r42.env;
            if (!(r10 === r5)) { block = 587; continue; }
            r5 = r7[11];
            if (!(r5 === r14)) { block = 587; continue; }
            r5 = r7[12];
            if (!(r5 === r13)) { block = 587; continue; }
            r28 = r7[13];
            r25 = r7[14];
            r23 = r7[15];
            r12 = r7[16];
            r5 = r7[17];
            r22 = r7[18];
            r21 = r7[19];
            r11 = r7[20];
            r10 = r7[21];
            r27 = r7[22];
            r24 = r7[23];
            r20 = r7[24];
            r19 = r7[25];
            r18 = r7[26];
            block = 1711; continue;
          case 587:
            r17 = r15[10];
            r17 = Reflect.apply(r16, r1, [r17]);
            r17 = r17.viewportWidthOf;
            r38 = Reflect.apply(r17, r1, [r37]);
            r32 = r42.env;
            r17 = r7[27];
            if (!(r17 === r14)) { block = 627; continue; }
            r30 = r7[28];
            block = 649; continue;
          case 627:
            r17 = make26621(r29);
            r0 = 27;
            r7[r0] = r14;
            r0 = 28;
            r7[r0] = r17;
            r30 = r17;
          case 649:
            r29[5] = r30;
            r17 = r6[3];
            r31 = r17.View;
            r33 = r15[12];
            r33 = Reflect.apply(r16, r1, [r33]);
            r33 = r33.panelStyles;
            r35 = r33.body;
            r33 = r7[29];
            if (!(r33 === r37)) { block = 720; continue; }
            r33 = r7[30];
            if (!(r33 === r14)) { block = 720; continue; }
            r33 = r7[31];
            if (!(r33 === r30)) { block = 720; continue; }
            r33 = r7[32];
            if (!(r33 === r13)) { block = 720; continue; }
            r33 = r7[33];
            block = 777; continue;
          case 720:
            r36 = r6[6];
            r34 = r36.map;
            r29 = make26622(r29);
            r29 = Reflect.apply(r34, r36, [r29]);
            r0 = 29;
            r7[r0] = r37;
            r0 = 30;
            r7[r0] = r14;
            r0 = 31;
            r7[r0] = r30;
            r0 = 32;
            r7[r0] = r13;
            r0 = 33;
            r7[r0] = r29;
            r33 = r29;
          case 777:
            r30 = r7[34];
            r34 = H.globalValue("Symbol");
            r29 = r34.for;
            r29 = Reflect.apply(r29, r34, [r26]);
            if (r30 === r29) { block = 807; continue; }
            r41 = r7[34];
            block = 857; continue;
          case 807:
            r29 = r6[5];
            r34 = r29.jsx;
            r30 = r17.View;
            r29 = {style: null};
            r36 = {flex: 1};
            r29.style = r36;
            r29 = Reflect.apply(r34, r1, [r30, r29]);
            r0 = 34;
            r7[r0] = r29;
            r41 = r29;
          case 857:
            r29 = r7[35];
            if (!(r29 === r13)) { block = 871; continue; }
            r34 = r7[36];
            block = 897; continue;
          case 871:
            r29 = "browser.devtools.common.refresh";
            r29 = Reflect.apply(r13, r1, [r29]);
            r0 = 35;
            r7[r0] = r13;
            r0 = 36;
            r7[r0] = r29;
            r34 = r29;
          case 897:
            r29 = r7[37];
            if (!(r29 === r34)) { block = 911; continue; }
            r30 = r7[38];
            block = 976; continue;
          case 911:
            r29 = r6[5];
            r39 = r29.jsx;
            r29 = r15[12];
            r29 = Reflect.apply(r16, r1, [r29]);
            r36 = r29.PanelButton;
            r29 = {label: null, onPress: null};
            r29.label = r34;
            r40 = r6[7];
            r29.onPress = r40;
            r29 = Reflect.apply(r39, r1, [r36, r29]);
            r0 = 37;
            r7[r0] = r34;
            r0 = 38;
            r7[r0] = r29;
            r30 = r29;
          case 976:
            r29 = r7[39];
            if (!(r29 === r33)) { block = 998; continue; }
            r29 = r7[40];
            if (!(r29 === r30)) { block = 998; continue; }
            r36 = r7[41];
            block = 1093; continue;
          case 998:
            r29 = r6[5];
            r39 = r29.jsxs;
            r34 = r17.View;
            r29 = {style: null, children: null};
            r40 = r15[12];
            r40 = Reflect.apply(r16, r1, [r40]);
            r40 = r40.panelStyles;
            r40 = r40.toolbar;
            r29.style = r40;
            r40 = [];
            r40[0] = r33;
            r40[1] = r41;
            r40[2] = r30;
            r29.children = r40;
            r29 = Reflect.apply(r39, r1, [r34, r29]);
            r0 = 39;
            r7[r0] = r33;
            r0 = 40;
            r7[r0] = r30;
            r0 = 41;
            r7[r0] = r29;
            r36 = r29;
          case 1093:
            r30 = r17.ScrollView;
            r29 = r15[12];
            r29 = Reflect.apply(r16, r1, [r29]);
            r29 = r29.panelStyles;
            r33 = r29.list;
            r29 = r15[12];
            r29 = Reflect.apply(r16, r1, [r29]);
            r29 = r29.panelStyles;
            r34 = r29.listContent;
            r29 = r17.View;
            r17 = r15[12];
            r17 = Reflect.apply(r16, r1, [r17]);
            r17 = r17.panelStyles;
            r40 = r17.kv;
            r39 = r7[42];
            r17 = r9.textMuted;
            if (!(r39 === r17)) { block = 1186; continue; }
            r43 = r7[43];
            block = 1256; continue;
          case 1186:
            r17 = r15[12];
            r17 = Reflect.apply(r16, r1, [r17]);
            r17 = r17.panelStyles;
            r39 = r17.kvKey;
            r17 = [];
            r17[0] = r39;
            r39 = {color: null};
            r41 = r9.textMuted;
            r39.color = r41;
            r17[1] = r39;
            r39 = r9.textMuted;
            r0 = 42;
            r7[r0] = r39;
            r0 = 43;
            r7[r0] = r17;
            r43 = r17;
          case 1256:
            r17 = r7[44];
            if (!(r17 === r13)) { block = 1270; continue; }
            r39 = r7[45];
            block = 1296; continue;
          case 1270:
            r17 = "browser.devtools.viewport.preset";
            r17 = Reflect.apply(r13, r1, [r17]);
            r0 = 44;
            r7[r0] = r13;
            r0 = 45;
            r7[r0] = r17;
            r39 = r17;
          case 1296:
            r17 = r7[46];
            if (!(r17 === r43)) { block = 1318; continue; }
            r17 = r7[47];
            if (!(r17 === r39)) { block = 1318; continue; }
            r41 = r7[48];
            block = 1380; continue;
          case 1318:
            r17 = r6[5];
            r45 = r17.jsx;
            r17 = r6[4];
            r44 = r17.default;
            r17 = {style: null, children: null};
            r17.style = r43;
            r17.children = r39;
            r17 = Reflect.apply(r45, r1, [r44, r17]);
            r0 = 46;
            r7[r0] = r43;
            r0 = 47;
            r7[r0] = r39;
            r0 = 48;
            r7[r0] = r17;
            r41 = r17;
          case 1380:
            r17 = r6[4];
            r17 = r17.default;
            r43 = r7[49];
            r39 = r9.text;
            if (!(r43 === r39)) { block = 1408; continue; }
            r39 = r7[50];
            block = 1478; continue;
          case 1408:
            r43 = r15[12];
            r43 = Reflect.apply(r16, r1, [r43]);
            r43 = r43.panelStyles;
            r44 = r43.kvValue;
            r43 = [];
            r43[0] = r44;
            r44 = {color: null};
            r45 = r9.text;
            r44.color = r45;
            r43[1] = r44;
            r44 = r9.text;
            r0 = 49;
            r7[r0] = r44;
            r0 = 50;
            r7[r0] = r43;
            r39 = r43;
          case 1478:
            if (r38 === r3) { block = 1504; continue; }
            r43 = {width: null};
            r43.width = r38;
            r38 = "browser.devtools.viewport.cssWidth";
            r38 = Reflect.apply(r13, r1, [r38, r43]);
            block = 1513; continue;
          case 1504:
            r43 = "browser.devtools.viewport.followWidth";
            r38 = Reflect.apply(r13, r1, [r43]);
          case 1513:
            r43 = r9.text;
            r0 = 7;
            r7[r0] = r43;
            r43 = r9.textMuted;
            r0 = 8;
            r7[r0] = r43;
            r0 = 9;
            r7[r0] = r37;
            r42 = r42.env;
            r0 = 10;
            r7[r0] = r42;
            r0 = 11;
            r7[r0] = r14;
            r0 = 12;
            r7[r0] = r13;
            r0 = 13;
            r7[r0] = r17;
            r0 = 14;
            r7[r0] = r29;
            r0 = 15;
            r7[r0] = r30;
            r0 = 16;
            r7[r0] = r31;
            r0 = 17;
            r7[r0] = r32;
            r0 = 18;
            r7[r0] = r33;
            r0 = 19;
            r7[r0] = r34;
            r0 = 20;
            r7[r0] = r35;
            r0 = 21;
            r7[r0] = r36;
            r0 = 22;
            r7[r0] = r37;
            r0 = 23;
            r7[r0] = r38;
            r0 = 24;
            r7[r0] = r39;
            r0 = 25;
            r7[r0] = r40;
            r0 = 26;
            r7[r0] = r41;
            r24 = r38;
            r18 = r41;
            r19 = r40;
            r20 = r39;
            r27 = r37;
            r10 = r36;
            r11 = r35;
            r21 = r34;
            r22 = r33;
            r5 = r32;
            r12 = r31;
            r23 = r30;
            r25 = r29;
            r28 = r17;
          case 1711:
            r17 = H.globalValue("HermesInternal");
            r17 = r17.concat;
            r31 = "";
            r27 = Reflect.apply(r17, r31, [r27, r24]);
            r17 = r7[51];
            if (!(r17 === r28)) { block = 1762; continue; }
            r17 = r7[52];
            if (!(r17 === r27)) { block = 1762; continue; }
            r17 = r7[53];
            if (!(r17 === r20)) { block = 1762; continue; }
            r24 = r7[54];
            block = 1822; continue;
          case 1762:
            r17 = r6[5];
            r29 = r17.jsx;
            r17 = {style: null, children: null};
            r17.style = r20;
            r17.children = r27;
            r17 = Reflect.apply(r29, r1, [r28, r17]);
            r0 = 51;
            r7[r0] = r28;
            r0 = 52;
            r7[r0] = r27;
            r0 = 53;
            r7[r0] = r20;
            r0 = 54;
            r7[r0] = r17;
            r24 = r17;
          case 1822:
            r17 = r7[55];
            if (!(r17 === r25)) { block = 1860; continue; }
            r17 = r7[56];
            if (!(r17 === r24)) { block = 1860; continue; }
            r17 = r7[57];
            if (!(r17 === r19)) { block = 1860; continue; }
            r17 = r7[58];
            if (!(r17 === r18)) { block = 1860; continue; }
            r20 = r7[59];
            block = 1939; continue;
          case 1860:
            r17 = r6[5];
            r27 = r17.jsxs;
            r17 = {style: null, children: null};
            r17.style = r19;
            r28 = [];
            r28[0] = r18;
            r28[1] = r24;
            r17.children = r28;
            r17 = Reflect.apply(r27, r1, [r25, r17]);
            r0 = 55;
            r7[r0] = r25;
            r0 = 56;
            r7[r0] = r24;
            r0 = 57;
            r7[r0] = r19;
            r0 = 58;
            r7[r0] = r18;
            r0 = 59;
            r7[r0] = r17;
            r20 = r17;
          case 1939:
            r18 = r7[60];
            r17 = r9.textMuted;
            if (!(r18 === r17)) { block = 1958; continue; }
            r19 = r7[61];
            block = 2028; continue;
          case 1958:
            r17 = r15[12];
            r17 = Reflect.apply(r16, r1, [r17]);
            r17 = r17.panelStyles;
            r18 = r17.kvKey;
            r17 = [];
            r17[0] = r18;
            r18 = {color: null};
            r24 = r9.textMuted;
            r18.color = r24;
            r17[1] = r18;
            r18 = r9.textMuted;
            r0 = 60;
            r7[r0] = r18;
            r0 = 61;
            r7[r0] = r17;
            r19 = r17;
          case 2028:
            r17 = r7[62];
            if (!(r17 === r13)) { block = 2042; continue; }
            r18 = r7[63];
            block = 2068; continue;
          case 2042:
            r17 = "browser.devtools.viewport.pageViewport";
            r17 = Reflect.apply(r13, r1, [r17]);
            r0 = 62;
            r7[r0] = r13;
            r0 = 63;
            r7[r0] = r17;
            r18 = r17;
          case 2068:
            r17 = r7[64];
            if (!(r17 === r19)) { block = 2090; continue; }
            r17 = r7[65];
            if (!(r17 === r18)) { block = 2090; continue; }
            r24 = r7[66];
            block = 2152; continue;
          case 2090:
            r17 = r6[5];
            r27 = r17.jsx;
            r17 = r6[4];
            r25 = r17.default;
            r17 = {style: null, children: null};
            r17.style = r19;
            r17.children = r18;
            r17 = Reflect.apply(r27, r1, [r25, r17]);
            r0 = 64;
            r7[r0] = r19;
            r0 = 65;
            r7[r0] = r18;
            r0 = 66;
            r7[r0] = r17;
            r24 = r17;
          case 2152:
            r18 = r7[67];
            r17 = r9.text;
            if (!(r18 === r17)) { block = 2171; continue; }
            r25 = r7[68];
            block = 2241; continue;
          case 2171:
            r17 = r15[12];
            r17 = Reflect.apply(r16, r1, [r17]);
            r17 = r17.panelStyles;
            r18 = r17.kvValue;
            r17 = [];
            r17[0] = r18;
            r18 = {color: null};
            r19 = r9.text;
            r18.color = r19;
            r17[1] = r18;
            r18 = r9.text;
            r0 = 67;
            r7[r0] = r18;
            r0 = 68;
            r7[r0] = r17;
            r25 = r17;
          case 2241:
            r17 = r7[69];
            if (!(r17 === r5)) { block = 2263; continue; }
            r17 = r7[70];
            if (!(r17 === r13)) { block = 2263; continue; }
            r19 = r7[71];
            block = 2350; continue;
          case 2263:
            if (r5 === r3) { block = 2317; continue; }
            r50 = r5.width;
            r48 = r5.height;
            r46 = r5.dpr;
            r17 = H.globalValue("HermesInternal");
            r27 = r17.concat;
            r47 = " · DPR ";
            r49 = " × ";
            r51 = r31;
            r17 = Reflect.apply(r27, r51, [r50, r49, r48, r47, r46]);
            block = 2326; continue;
          case 2317:
            r18 = "browser.devtools.viewport.notRead";
            r17 = Reflect.apply(r13, r1, [r18]);
          case 2326:
            r0 = 69;
            r7[r0] = r5;
            r0 = 70;
            r7[r0] = r13;
            r0 = 71;
            r7[r0] = r17;
            r19 = r17;
          case 2350:
            r17 = r7[72];
            if (!(r17 === r25)) { block = 2372; continue; }
            r17 = r7[73];
            if (!(r17 === r19)) { block = 2372; continue; }
            r18 = r7[74];
            block = 2434; continue;
          case 2372:
            r17 = r6[5];
            r28 = r17.jsx;
            r17 = r6[4];
            r27 = r17.default;
            r17 = {style: null, children: null};
            r17.style = r25;
            r17.children = r19;
            r17 = Reflect.apply(r28, r1, [r27, r17]);
            r0 = 72;
            r7[r0] = r25;
            r0 = 73;
            r7[r0] = r19;
            r0 = 74;
            r7[r0] = r17;
            r18 = r17;
          case 2434:
            r17 = r7[75];
            if (!(r17 === r24)) { block = 2456; continue; }
            r17 = r7[76];
            if (!(r17 === r18)) { block = 2456; continue; }
            r19 = r7[77];
            block = 2551; continue;
          case 2456:
            r17 = r6[5];
            r27 = r17.jsxs;
            r17 = r6[3];
            r25 = r17.View;
            r17 = {style: null, children: null};
            r28 = r15[12];
            r28 = Reflect.apply(r16, r1, [r28]);
            r28 = r28.panelStyles;
            r28 = r28.kv;
            r17.style = r28;
            r28 = [];
            r28[0] = r24;
            r28[1] = r18;
            r17.children = r28;
            r17 = Reflect.apply(r27, r1, [r25, r17]);
            r0 = 75;
            r7[r0] = r24;
            r0 = 76;
            r7[r0] = r18;
            r0 = 77;
            r7[r0] = r17;
            r19 = r17;
          case 2551:
            r18 = r7[78];
            r17 = r9.textMuted;
            if (!(r18 === r17)) { block = 2570; continue; }
            r24 = r7[79];
            block = 2640; continue;
          case 2570:
            r17 = r15[12];
            r17 = Reflect.apply(r16, r1, [r17]);
            r17 = r17.panelStyles;
            r18 = r17.kvKey;
            r17 = [];
            r17[0] = r18;
            r18 = {color: null};
            r25 = r9.textMuted;
            r18.color = r25;
            r17[1] = r18;
            r18 = r9.textMuted;
            r0 = 78;
            r7[r0] = r18;
            r0 = 79;
            r7[r0] = r17;
            r24 = r17;
          case 2640:
            r17 = r7[80];
            if (!(r17 === r13)) { block = 2654; continue; }
            r18 = r7[81];
            block = 2680; continue;
          case 2654:
            r17 = "browser.devtools.viewport.title";
            r17 = Reflect.apply(r13, r1, [r17]);
            r0 = 80;
            r7[r0] = r13;
            r0 = 81;
            r7[r0] = r17;
            r18 = r17;
          case 2680:
            r17 = r7[82];
            if (!(r17 === r24)) { block = 2702; continue; }
            r17 = r7[83];
            if (!(r17 === r18)) { block = 2702; continue; }
            r25 = r7[84];
            block = 2764; continue;
          case 2702:
            r17 = r6[5];
            r28 = r17.jsx;
            r17 = r6[4];
            r27 = r17.default;
            r17 = {style: null, children: null};
            r17.style = r24;
            r17.children = r18;
            r17 = Reflect.apply(r28, r1, [r27, r17]);
            r0 = 82;
            r7[r0] = r24;
            r0 = 83;
            r7[r0] = r18;
            r0 = 84;
            r7[r0] = r17;
            r25 = r17;
          case 2764:
            r18 = r7[85];
            r17 = r9.text;
            if (!(r18 === r17)) { block = 2783; continue; }
            r27 = r7[86];
            block = 2853; continue;
          case 2783:
            r17 = r15[12];
            r17 = Reflect.apply(r16, r1, [r17]);
            r17 = r17.panelStyles;
            r18 = r17.kvValue;
            r17 = [];
            r17[0] = r18;
            r18 = {color: null};
            r24 = r9.text;
            r18.color = r24;
            r17[1] = r18;
            r18 = r9.text;
            r0 = 85;
            r7[r0] = r18;
            r0 = 86;
            r7[r0] = r17;
            r27 = r17;
          case 2853:
            r2 = r5 == r3;
            r18 = void 0;
            if (r2) { block = 2867; continue; }
            r18 = r5.title;
          case 2867:
            if (r18) { block = 2874; continue; }
            r18 = "—";
          case 2874:
            r17 = r7[87];
            if (!(r17 === r27)) { block = 2896; continue; }
            r17 = r7[88];
            if (!(r17 === r18)) { block = 2896; continue; }
            r24 = r7[89];
            block = 2962; continue;
          case 2896:
            r17 = r6[5];
            r29 = r17.jsx;
            r17 = r6[4];
            r28 = r17.default;
            r17 = {numberOfLines: 2, style: null, children: null};
            r17.style = r27;
            r17.children = r18;
            r17 = Reflect.apply(r29, r1, [r28, r17]);
            r0 = 87;
            r7[r0] = r27;
            r0 = 88;
            r7[r0] = r18;
            r0 = 89;
            r7[r0] = r17;
            r24 = r17;
          case 2962:
            r17 = r7[90];
            if (!(r17 === r25)) { block = 2984; continue; }
            r17 = r7[91];
            if (!(r17 === r24)) { block = 2984; continue; }
            r18 = r7[92];
            block = 3079; continue;
          case 2984:
            r17 = r6[5];
            r28 = r17.jsxs;
            r17 = r6[3];
            r27 = r17.View;
            r17 = {style: null, children: null};
            r29 = r15[12];
            r29 = Reflect.apply(r16, r1, [r29]);
            r29 = r29.panelStyles;
            r29 = r29.kv;
            r17.style = r29;
            r29 = [];
            r29[0] = r25;
            r29[1] = r24;
            r17.children = r29;
            r17 = Reflect.apply(r28, r1, [r27, r17]);
            r0 = 90;
            r7[r0] = r25;
            r0 = 91;
            r7[r0] = r24;
            r0 = 92;
            r7[r0] = r17;
            r18 = r17;
          case 3079:
            r24 = r7[93];
            r17 = r9.textMuted;
            if (!(r24 === r17)) { block = 3098; continue; }
            r25 = r7[94];
            block = 3168; continue;
          case 3098:
            r17 = r15[12];
            r17 = Reflect.apply(r16, r1, [r17]);
            r17 = r17.panelStyles;
            r24 = r17.kvKey;
            r17 = [];
            r17[0] = r24;
            r24 = {color: null};
            r27 = r9.textMuted;
            r24.color = r27;
            r17[1] = r24;
            r24 = r9.textMuted;
            r0 = 93;
            r7[r0] = r24;
            r0 = 94;
            r7[r0] = r17;
            r25 = r17;
          case 3168:
            r17 = r7[95];
            if (!(r17 === r13)) { block = 3182; continue; }
            r24 = r7[96];
            block = 3208; continue;
          case 3182:
            r17 = "browser.devtools.viewport.address";
            r17 = Reflect.apply(r13, r1, [r17]);
            r0 = 95;
            r7[r0] = r13;
            r0 = 96;
            r7[r0] = r17;
            r24 = r17;
          case 3208:
            r17 = r7[97];
            if (!(r17 === r25)) { block = 3230; continue; }
            r17 = r7[98];
            if (!(r17 === r24)) { block = 3230; continue; }
            r27 = r7[99];
            block = 3292; continue;
          case 3230:
            r17 = r6[5];
            r29 = r17.jsx;
            r17 = r6[4];
            r28 = r17.default;
            r17 = {style: null, children: null};
            r17.style = r25;
            r17.children = r24;
            r17 = Reflect.apply(r29, r1, [r28, r17]);
            r0 = 97;
            r7[r0] = r25;
            r0 = 98;
            r7[r0] = r24;
            r0 = 99;
            r7[r0] = r17;
            r27 = r17;
          case 3292:
            r24 = r7[100];
            r17 = r9.text;
            if (!(r24 === r17)) { block = 3311; continue; }
            r28 = r7[101];
            block = 3381; continue;
          case 3311:
            r17 = r15[12];
            r17 = Reflect.apply(r16, r1, [r17]);
            r17 = r17.panelStyles;
            r24 = r17.kvValue;
            r17 = [];
            r17[0] = r24;
            r24 = {color: null};
            r25 = r9.text;
            r24.color = r25;
            r17[1] = r24;
            r24 = r9.text;
            r0 = 100;
            r7[r0] = r24;
            r0 = 101;
            r7[r0] = r17;
            r28 = r17;
          case 3381:
            r2 = r5 == r3;
            r24 = void 0;
            if (r2) { block = 3395; continue; }
            r24 = r5.url;
          case 3395:
            if (r24) { block = 3402; continue; }
            r24 = "—";
          case 3402:
            r17 = r7[102];
            if (!(r17 === r28)) { block = 3424; continue; }
            r17 = r7[103];
            if (!(r17 === r24)) { block = 3424; continue; }
            r25 = r7[104];
            block = 3486; continue;
          case 3424:
            r17 = r6[5];
            r30 = r17.jsx;
            r17 = r6[4];
            r29 = r17.default;
            r17 = {selectable: true, numberOfLines: 2, style: null, children: null};
            r17.style = r28;
            r17.children = r24;
            r17 = Reflect.apply(r30, r1, [r29, r17]);
            r0 = 102;
            r7[r0] = r28;
            r0 = 103;
            r7[r0] = r24;
            r0 = 104;
            r7[r0] = r17;
            r25 = r17;
          case 3486:
            r17 = r7[105];
            if (!(r17 === r27)) { block = 3508; continue; }
            r17 = r7[106];
            if (!(r17 === r25)) { block = 3508; continue; }
            r17 = r7[107];
            block = 3603; continue;
          case 3508:
            r24 = r6[5];
            r29 = r24.jsxs;
            r24 = r6[3];
            r28 = r24.View;
            r24 = {style: null, children: null};
            r30 = r15[12];
            r30 = Reflect.apply(r16, r1, [r30]);
            r30 = r30.panelStyles;
            r30 = r30.kv;
            r24.style = r30;
            r30 = [];
            r30[0] = r27;
            r30[1] = r25;
            r24.children = r30;
            r24 = Reflect.apply(r29, r1, [r28, r24]);
            r0 = 105;
            r7[r0] = r27;
            r0 = 106;
            r7[r0] = r25;
            r0 = 107;
            r7[r0] = r24;
            r17 = r24;
          case 3603:
            r24 = r7[108];
            r25 = H.globalValue("Symbol");
            r8 = r25.for;
            r8 = Reflect.apply(r8, r25, [r26]);
            if (r24 === r8) { block = 3633; continue; }
            r26 = r7[108];
            block = 3683; continue;
          case 3633:
            r8 = r6[5];
            r25 = r8.jsx;
            r8 = r15[12];
            r8 = Reflect.apply(r16, r1, [r8]);
            r24 = r8.PanelSection;
            r8 = {title: "User-Agent"};
            r8 = Reflect.apply(r25, r1, [r24, r8]);
            r0 = 108;
            r7[r0] = r8;
            r26 = r8;
          case 3683:
            r24 = r7[109];
            r8 = r9.textSecondary;
            if (!(r24 === r8)) { block = 3702; continue; }
            r24 = r7[110];
            block = 3772; continue;
          case 3702:
            r8 = r15[12];
            r8 = Reflect.apply(r16, r1, [r8]);
            r8 = r8.panelStyles;
            r25 = r8.detailBlock;
            r8 = [];
            r8[0] = r25;
            r25 = {color: null};
            r27 = r9.textSecondary;
            r25.color = r27;
            r8[1] = r25;
            r9 = r9.textSecondary;
            r0 = 109;
            r7[r0] = r9;
            r0 = 110;
            r7[r0] = r8;
            r24 = r8;
          case 3772:
            r3 = r5 == r3;
            r9 = void 0;
            if (r3) { block = 3787; continue; }
            r9 = r5.userAgent;
          case 3787:
            if (r9) { block = 3794; continue; }
            r9 = "—";
          case 3794:
            r5 = r7[111];
            if (!(r5 === r24)) { block = 3816; continue; }
            r5 = r7[112];
            if (!(r5 === r9)) { block = 3816; continue; }
            r8 = r7[113];
            block = 3878; continue;
          case 3816:
            r5 = r6[5];
            r27 = r5.jsx;
            r5 = r6[4];
            r25 = r5.default;
            r5 = {selectable: true, style: null, children: null};
            r5.style = r24;
            r5.children = r9;
            r5 = Reflect.apply(r27, r1, [r25, r5]);
            r0 = 111;
            r7[r0] = r24;
            r0 = 112;
            r7[r0] = r9;
            r0 = 113;
            r7[r0] = r5;
            r8 = r5;
          case 3878:
            r5 = r7[114];
            if (!(r5 === r23)) { block = 3951; continue; }
            r5 = r7[115];
            if (!(r5 === r22)) { block = 3951; continue; }
            r5 = r7[116];
            if (!(r5 === r21)) { block = 3951; continue; }
            r5 = r7[117];
            if (!(r5 === r20)) { block = 3951; continue; }
            r5 = r7[118];
            if (!(r5 === r19)) { block = 3951; continue; }
            r5 = r7[119];
            if (!(r5 === r18)) { block = 3951; continue; }
            r5 = r7[120];
            if (!(r5 === r17)) { block = 3951; continue; }
            r5 = r7[121];
            if (!(r5 === r8)) { block = 3951; continue; }
            r9 = r7[122];
            block = 4082; continue;
          case 3951:
            r5 = r6[5];
            r24 = r5.jsxs;
            r5 = {style: null, contentContainerStyle: null, children: null};
            r5.style = r22;
            r5.contentContainerStyle = r21;
            r25 = [];
            r25[0] = r20;
            r25[1] = r19;
            r25[2] = r18;
            r25[3] = r17;
            r25[4] = r26;
            r25[5] = r8;
            r5.children = r25;
            r5 = Reflect.apply(r24, r1, [r23, r5]);
            r0 = 114;
            r7[r0] = r23;
            r0 = 115;
            r7[r0] = r22;
            r0 = 116;
            r7[r0] = r21;
            r0 = 117;
            r7[r0] = r20;
            r0 = 118;
            r7[r0] = r19;
            r0 = 119;
            r7[r0] = r18;
            r0 = 120;
            r7[r0] = r17;
            r0 = 121;
            r7[r0] = r8;
            r0 = 122;
            r7[r0] = r5;
            r9 = r5;
          case 4082:
            r5 = r7[123];
            if (!(r5 === r14)) { block = 4107; continue; }
            r5 = r7[124];
            if (!(r5 === r13)) { block = 4107; continue; }
            r8 = r7[125];
            block = 4235; continue;
          case 4107:
            if (r14 === r1) { block = 4162; continue; }
            r5 = r6[5];
            r18 = r5.jsx;
            r5 = r15[12];
            r5 = Reflect.apply(r16, r1, [r5]);
            r17 = r5.PanelHint;
            r5 = {text: null};
            r19 = "browser.devtools.viewport.hintReload";
            r19 = Reflect.apply(r13, r1, [r19]);
            r5.text = r19;
            r5 = Reflect.apply(r18, r1, [r17, r5]);
            block = 4211; continue;
          case 4162:
            r17 = r6[5];
            r17 = r17.jsx;
            r15 = r15[12];
            r15 = Reflect.apply(r16, r1, [r15]);
            r16 = r15.PanelHint;
            r15 = {text: null};
            r18 = "browser.devtools.viewport.hintReadOnly";
            r18 = Reflect.apply(r13, r1, [r18]);
            r15.text = r18;
            r5 = Reflect.apply(r17, r1, [r16, r15]);
          case 4211:
            r0 = 123;
            r7[r0] = r14;
            r0 = 124;
            r7[r0] = r13;
            r0 = 125;
            r7[r0] = r5;
            r8 = r5;
          case 4235:
            r5 = r7[126];
            if (!(r5 === r12)) { block = 4281; continue; }
            r5 = r7[127];
            if (!(r5 === r11)) { block = 4281; continue; }
            r5 = r7[128];
            if (!(r5 === r10)) { block = 4281; continue; }
            r5 = r7[129];
            if (!(r5 === r9)) { block = 4281; continue; }
            r5 = r7[130];
            if (!(r5 === r8)) { block = 4281; continue; }
            r5 = r7[131];
            block = 4371; continue;
          case 4281:
            r6 = r6[5];
            r13 = r6.jsxs;
            r6 = {style: null, children: null};
            r6.style = r11;
            r14 = [];
            r14[0] = r10;
            r14[1] = r9;
            r14[2] = r8;
            r6.children = r14;
            r6 = Reflect.apply(r13, r1, [r12, r6]);
            r0 = 126;
            r7[r0] = r12;
            r0 = 127;
            r7[r0] = r11;
            r0 = 128;
            r7[r0] = r10;
            r0 = 129;
            r7[r0] = r9;
            r0 = 130;
            r7[r0] = r8;
            r0 = 131;
            r7[r0] = r6;
            r5 = r6;
          case 4371:
            return r5;
        }
      }
    }, env);
  }

  // F16192 · _temp
  function make16192(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_sendDevToolsCommand = value4.sendDevToolsCommand;
      const value5 = value2[11];
      const value6 = value(value5);
      const get_devtoolsEnvScript = value6.devtoolsEnvScript;
      const value7 = get_devtoolsEnvScript();
      return get_sendDevToolsCommand(value7);
    }, env);
  }

  // F26619 · t1
  function make26619(env) {
    return H.capture(function t1() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_loadPreviewViewport = value4.loadPreviewViewport;
      const value5 = get_loadPreviewViewport();
      const get_then = value5.then;
      const value6 = env[3];
      Reflect.apply(get_then, value5, [value6]);
      return void 0;
    }, env);
  }

  // F26620 · t3
  function make26620(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r1 = r1[2];
      r1 = r1.pageReady;
      r0 = void 0;
      if (!(r1)) {
        return r0;
      }
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r2 = r1[11];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.sendDevToolsCommand;
      r1 = r1[11];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.devtoolsEnvScript;
      r1 = Reflect.apply(r1, r0, []);
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F26621 · _t
  function make26621(env) {
    return H.capture(function _t(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[0];
      r0 = void 0;
      if (!(r2 === r0)) {
        r1 = arg1;
        r1 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      return r0;
    }, env);
  }

  // F26622
  function make26622(env) {
    return H.capture(function fn26622(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[5];
      const get_jsx = value.jsx;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[12];
      const value5 = value2(value4);
      const get_PanelChip = value5.PanelChip;
      const value6 = {label: null, active: null, disabled: null, onPress: null};
      const value7 = env[1];
      const get_labelKey = arg1.labelKey;
      const value8 = value7(get_labelKey);
      value6.label = value8;
      const get_key = arg1.key;
      const value9 = env[4];
      const value10 = get_key === value9;
      value6.active = value10;
      const value11 = env[0];
      const value12 = value11 === void 0;
      value6.disabled = value12;
      value6.onPress = make33821(scope);
      const get_key2 = arg1.key;
      return get_jsx(get_PanelChip, value6, get_key2);
    }, env);
  }

  // F33821 · onPress
  function make33821(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[5];
      const value2 = env[0];
      const get_key = value2.key;
      return value(get_key);
    }, env);
  }

  return make2307(void 0);
};
