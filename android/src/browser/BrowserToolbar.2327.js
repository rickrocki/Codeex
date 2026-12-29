// Metro 2327 · BrowserToolbar
module.exports = function(H) {
  // F2328
  function make2328(env) {
    return H.capture(function module2327(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make16263(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[0];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[3];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported6 = metroRequire(value8);
      const get_default3 = imported6.default;
      const value9 = dependencies[4];
      const imported7 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value10;
      const value11 = dependencies[5];
      const imported8 = metroRequire(value11);
      scope[5] = imported8;
      return void 0;
    }, env);
  }

  // F16263 · BrowserToolbar
  function make16263(env) {
    return H.capture(function BrowserToolbar(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = arg1;
            r19 = r4[0];
            r18 = r4[1];
            r5 = r18[6];
            r1 = void 0;
            r5 = Reflect.apply(r19, r1, [r5]);
            r5 = r5.c;
            r0 = 87;
            r5 = Reflect.apply(r5, r1, [r0]);
            r9 = r3.canGoBack;
            r7 = r3.canGoForward;
            r12 = r3.tabCount;
            r6 = r3.menuOpen;
            r11 = r3.bottomInset;
            r27 = r3.onBack;
            r17 = r3.onForward;
            r22 = r3.onNewTab;
            r20 = r3.onTabs;
            r15 = r3.onMenu;
            r26 = r3.onShowHistory;
            r21 = r3.onMultiSelect;
            r23 = r3.onNewIncognito;
            r3 = r18[7];
            r3 = Reflect.apply(r19, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r3 = r3.colors;
            r8 = r18[8];
            r8 = Reflect.apply(r19, r1, [r8]);
            r8 = r8.useT;
            r13 = Reflect.apply(r8, r1, []);
            r10 = r3.textMuted;
            r24 = r3.background;
            r8 = r5[0];
            if (!(r8 === r11)) { block = 182; continue; }
            r14 = r5[1];
            block = 218; continue;
          case 182:
            r8 = r18[9];
            r8 = Reflect.apply(r19, r1, [r8]);
            r8 = r8.browserBottomPad;
            r8 = Reflect.apply(r8, r1, [r11]);
            r0 = 0;
            r5[r0] = r11;
            r0 = 1;
            r5[r0] = r8;
            r14 = r8;
          case 218:
            r11 = r5[2];
            r8 = r3.background;
            if (!(r11 === r8)) { block = 246; continue; }
            r8 = r5[3];
            if (!(r8 === r14)) { block = 246; continue; }
            r8 = r5[4];
            block = 351; continue;
          case 246:
            r11 = r18[9];
            r11 = Reflect.apply(r19, r1, [r11]);
            r11 = r11.styles;
            r16 = r11.toolbar;
            r11 = [];
            r11[0] = r16;
            r16 = {backgroundColor: null, shadowColor: null, paddingBottom: null};
            r16.backgroundColor = r24;
            r24 = r18[10];
            r24 = Reflect.apply(r19, r1, [r24]);
            r24 = r24.ink;
            r24 = r24.shadow;
            r16.shadowColor = r24;
            r16.paddingBottom = r14;
            r11[1] = r16;
            r16 = r3.background;
            r0 = 2;
            r5[r0] = r16;
            r0 = 3;
            r5[r0] = r14;
            r0 = 4;
            r5[r0] = r11;
            r8 = r11;
          case 351:
            r11 = r5[5];
            if (!(r11 === r13)) { block = 365; continue; }
            r24 = r5[6];
            block = 391; continue;
          case 365:
            r11 = "browser.toolbar.back";
            r11 = Reflect.apply(r13, r1, [r11]);
            r0 = 5;
            r5[r0] = r13;
            r0 = 6;
            r5[r0] = r11;
            r24 = r11;
          case 391:
            r2 = !r9;
            r11 = r5[7];
            if (!(r11 === r2)) { block = 408; continue; }
            r16 = r5[8];
            block = 435; continue;
          case 408:
            r11 = {disabled: null};
            r11.disabled = r2;
            r0 = 7;
            r5[r0] = r2;
            r0 = 8;
            r5[r0] = r11;
            r16 = r11;
          case 435:
            r11 = r5[9];
            if (!(r11 === r26)) { block = 457; continue; }
            r11 = r5[10];
            if (!(r11 === r13)) { block = 457; continue; }
            r14 = r5[11];
            block = 495; continue;
          case 457:
            r11 = void 0;
            if (!r26) { block = 471; continue; }
            r25 = "browser.toolbar.backHint";
            r11 = Reflect.apply(r13, r1, [r25]);
          case 471:
            r0 = 9;
            r5[r0] = r26;
            r0 = 10;
            r5[r0] = r13;
            r0 = 11;
            r5[r0] = r11;
            r14 = r11;
          case 495:
            r2 = !r9;
            r11 = r10;
            if (!r9) { block = 509; continue; }
            r11 = r3.text;
          case 509:
            r9 = r5[12];
            if (!(r9 === r11)) { block = 523; continue; }
            r25 = r5[13];
            block = 584; continue;
          case 523:
            r9 = r4[5];
            r29 = r9.jsx;
            r9 = r18[11];
            r9 = Reflect.apply(r19, r1, [r9]);
            r28 = r9.IconArrowLeftOutline18;
            r9 = {size: 24, color: null};
            r9.color = r11;
            r9 = Reflect.apply(r29, r1, [r28, r9]);
            r0 = 12;
            r5[r0] = r11;
            r0 = 13;
            r5[r0] = r9;
            r25 = r9;
          case 584:
            r9 = r5[14];
            if (!(r9 === r27)) { block = 649; continue; }
            r9 = r5[15];
            if (!(r9 === r26)) { block = 649; continue; }
            r9 = r5[16];
            if (!(r9 === r25)) { block = 649; continue; }
            r9 = r5[17];
            if (!(r9 === r24)) { block = 649; continue; }
            r9 = r5[18];
            if (!(r9 === r16)) { block = 649; continue; }
            r9 = r5[19];
            if (!(r9 === r14)) { block = 649; continue; }
            r9 = r5[20];
            if (!(r9 === r2)) { block = 649; continue; }
            r11 = r5[21];
            block = 794; continue;
          case 649:
            r9 = r4[5];
            r29 = r9.jsx;
            r9 = r4[4];
            r28 = r9.default;
            r9 = {style: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, accessibilityHint: null, disabled: null, onPress: null, onLongPress: null, children: null};
            r30 = r18[9];
            r30 = Reflect.apply(r19, r1, [r30]);
            r30 = r30.styles;
            r30 = r30.toolCell;
            r9.style = r30;
            r9.accessibilityLabel = r24;
            r9.accessibilityState = r16;
            r9.accessibilityHint = r14;
            r9.disabled = r2;
            r9.onPress = r27;
            r9.onLongPress = r26;
            r9.children = r25;
            r9 = Reflect.apply(r29, r1, [r28, r9]);
            r0 = 14;
            r5[r0] = r27;
            r0 = 15;
            r5[r0] = r26;
            r0 = 16;
            r5[r0] = r25;
            r0 = 17;
            r5[r0] = r24;
            r0 = 18;
            r5[r0] = r16;
            r0 = 19;
            r5[r0] = r14;
            r0 = 20;
            r5[r0] = r2;
            r0 = 21;
            r5[r0] = r9;
            r11 = r9;
          case 794:
            r9 = r5[22];
            if (!(r9 === r13)) { block = 808; continue; }
            r16 = r5[23];
            block = 834; continue;
          case 808:
            r9 = "browser.toolbar.forward";
            r9 = Reflect.apply(r13, r1, [r9]);
            r0 = 22;
            r5[r0] = r13;
            r0 = 23;
            r5[r0] = r9;
            r16 = r9;
          case 834:
            r2 = !r7;
            r9 = r5[24];
            if (!(r9 === r2)) { block = 851; continue; }
            r14 = r5[25];
            block = 878; continue;
          case 851:
            r9 = {disabled: null};
            r9.disabled = r2;
            r0 = 24;
            r5[r0] = r2;
            r0 = 25;
            r5[r0] = r9;
            r14 = r9;
          case 878:
            r2 = !r7;
            if (!r7) { block = 889; continue; }
            r10 = r3.text;
          case 889:
            r7 = r5[26];
            if (!(r7 === r10)) { block = 903; continue; }
            r9 = r5[27];
            block = 1018; continue;
          case 903:
            r26 = r4[5];
            r25 = r26.jsx;
            r7 = r4[2];
            r24 = r7.View;
            r7 = {style: null, children: null};
            r27 = r18[9];
            r27 = Reflect.apply(r19, r1, [r27]);
            r27 = r27.styles;
            r27 = r27.forwardIcon;
            r7.style = r27;
            r28 = r26.jsx;
            r26 = r18[11];
            r26 = Reflect.apply(r19, r1, [r26]);
            r27 = r26.IconArrowLeftOutline18;
            r26 = {size: 24, color: null};
            r26.color = r10;
            r26 = Reflect.apply(r28, r1, [r27, r26]);
            r7.children = r26;
            r7 = Reflect.apply(r25, r1, [r24, r7]);
            r0 = 26;
            r5[r0] = r10;
            r0 = 27;
            r5[r0] = r7;
            r9 = r7;
          case 1018:
            r7 = r5[28];
            if (!(r7 === r17)) { block = 1067; continue; }
            r7 = r5[29];
            if (!(r7 === r16)) { block = 1067; continue; }
            r7 = r5[30];
            if (!(r7 === r14)) { block = 1067; continue; }
            r7 = r5[31];
            if (!(r7 === r2)) { block = 1067; continue; }
            r7 = r5[32];
            if (!(r7 === r9)) { block = 1067; continue; }
            r10 = r5[33];
            block = 1190; continue;
          case 1067:
            r7 = r4[5];
            r25 = r7.jsx;
            r7 = r4[4];
            r24 = r7.default;
            r7 = {style: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, disabled: null, onPress: null, children: null};
            r26 = r18[9];
            r26 = Reflect.apply(r19, r1, [r26]);
            r26 = r26.styles;
            r26 = r26.toolCell;
            r7.style = r26;
            r7.accessibilityLabel = r16;
            r7.accessibilityState = r14;
            r7.disabled = r2;
            r7.onPress = r17;
            r7.children = r9;
            r7 = Reflect.apply(r25, r1, [r24, r7]);
            r0 = 28;
            r5[r0] = r17;
            r0 = 29;
            r5[r0] = r16;
            r0 = 30;
            r5[r0] = r14;
            r0 = 31;
            r5[r0] = r2;
            r0 = 32;
            r5[r0] = r9;
            r0 = 33;
            r5[r0] = r7;
            r10 = r7;
          case 1190:
            r7 = r5[34];
            if (!(r7 === r13)) { block = 1204; continue; }
            r17 = r5[35];
            block = 1230; continue;
          case 1204:
            r7 = "browser.toolbar.newTab";
            r7 = Reflect.apply(r13, r1, [r7]);
            r0 = 34;
            r5[r0] = r13;
            r0 = 35;
            r5[r0] = r7;
            r17 = r7;
          case 1230:
            r7 = r5[36];
            if (!(r7 === r23)) { block = 1252; continue; }
            r7 = r5[37];
            if (!(r7 === r13)) { block = 1252; continue; }
            r16 = r5[38];
            block = 1290; continue;
          case 1252:
            r7 = void 0;
            if (!r23) { block = 1266; continue; }
            r9 = "browser.toolbar.newTabHint";
            r7 = Reflect.apply(r13, r1, [r9]);
          case 1266:
            r0 = 36;
            r5[r0] = r23;
            r0 = 37;
            r5[r0] = r13;
            r0 = 38;
            r5[r0] = r7;
            r16 = r7;
          case 1290:
            r9 = r5[39];
            r7 = r3.text;
            if (!(r9 === r7)) { block = 1309; continue; }
            r14 = r5[40];
            block = 1380; continue;
          case 1309:
            r7 = r4[5];
            r24 = r7.jsx;
            r7 = r18[11];
            r7 = Reflect.apply(r19, r1, [r7]);
            r9 = r7.IconPlusOutline16;
            r7 = {size: 24, color: null};
            r25 = r3.text;
            r7.color = r25;
            r7 = Reflect.apply(r24, r1, [r9, r7]);
            r9 = r3.text;
            r0 = 39;
            r5[r0] = r9;
            r0 = 40;
            r5[r0] = r7;
            r14 = r7;
          case 1380:
            r7 = r5[41];
            if (!(r7 === r23)) { block = 1429; continue; }
            r7 = r5[42];
            if (!(r7 === r22)) { block = 1429; continue; }
            r7 = r5[43];
            if (!(r7 === r17)) { block = 1429; continue; }
            r7 = r5[44];
            if (!(r7 === r16)) { block = 1429; continue; }
            r7 = r5[45];
            if (!(r7 === r14)) { block = 1429; continue; }
            r9 = r5[46];
            block = 1552; continue;
          case 1429:
            r7 = r4[5];
            r25 = r7.jsx;
            r7 = r4[4];
            r24 = r7.default;
            r7 = {style: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityHint: null, onPress: null, onLongPress: null, children: null};
            r26 = r18[9];
            r26 = Reflect.apply(r19, r1, [r26]);
            r26 = r26.styles;
            r26 = r26.toolCell;
            r7.style = r26;
            r7.accessibilityLabel = r17;
            r7.accessibilityHint = r16;
            r7.onPress = r22;
            r7.onLongPress = r23;
            r7.children = r14;
            r7 = Reflect.apply(r25, r1, [r24, r7]);
            r0 = 41;
            r5[r0] = r23;
            r0 = 42;
            r5[r0] = r22;
            r0 = 43;
            r5[r0] = r17;
            r0 = 44;
            r5[r0] = r16;
            r0 = 45;
            r5[r0] = r14;
            r0 = 46;
            r5[r0] = r7;
            r9 = r7;
          case 1552:
            r7 = r5[47];
            if (!(r7 === r13)) { block = 1574; continue; }
            r7 = r5[48];
            if (!(r7 === r12)) { block = 1574; continue; }
            r17 = r5[49];
            block = 1618; continue;
          case 1574:
            r14 = {count: null};
            r14.count = r12;
            r7 = "browser.toolbar.tabs";
            r7 = Reflect.apply(r13, r1, [r7, r14]);
            r0 = 47;
            r5[r0] = r13;
            r0 = 48;
            r5[r0] = r12;
            r0 = 49;
            r5[r0] = r7;
            r17 = r7;
          case 1618:
            r7 = r5[50];
            if (!(r7 === r21)) { block = 1640; continue; }
            r7 = r5[51];
            if (!(r7 === r13)) { block = 1640; continue; }
            r16 = r5[52];
            block = 1678; continue;
          case 1640:
            r7 = void 0;
            if (!r21) { block = 1654; continue; }
            r14 = "browser.toolbar.tabsHint";
            r7 = Reflect.apply(r13, r1, [r14]);
          case 1654:
            r0 = 50;
            r5[r0] = r21;
            r0 = 51;
            r5[r0] = r13;
            r0 = 52;
            r5[r0] = r7;
            r16 = r7;
          case 1678:
            r14 = r5[53];
            r7 = r3.textMuted;
            if (!(r14 === r7)) { block = 1697; continue; }
            r22 = r5[54];
            block = 1766; continue;
          case 1697:
            r7 = r18[9];
            r7 = Reflect.apply(r19, r1, [r7]);
            r7 = r7.styles;
            r14 = r7.tabCount;
            r7 = [];
            r7[0] = r14;
            r14 = {borderColor: null};
            r23 = r3.textMuted;
            r14.borderColor = r23;
            r7[1] = r14;
            r14 = r3.textMuted;
            r0 = 53;
            r5[r0] = r14;
            r0 = 54;
            r5[r0] = r7;
            r22 = r7;
          case 1766:
            r14 = r5[55];
            r7 = r3.text;
            if (!(r14 === r7)) { block = 1785; continue; }
            r23 = r5[56];
            block = 1854; continue;
          case 1785:
            r7 = r18[9];
            r7 = Reflect.apply(r19, r1, [r7]);
            r7 = r7.styles;
            r14 = r7.tabCountText;
            r7 = [];
            r7[0] = r14;
            r14 = {color: null};
            r24 = r3.text;
            r14.color = r24;
            r7[1] = r14;
            r14 = r3.text;
            r0 = 55;
            r5[r0] = r14;
            r0 = 56;
            r5[r0] = r7;
            r23 = r7;
          case 1854:
            r7 = globalThis;
            r7 = H.globalValue("String");
            r14 = Reflect.apply(r7, r1, [r12]);
            r7 = r5[57];
            if (!(r7 === r23)) { block = 1889; continue; }
            r7 = r5[58];
            if (!(r7 === r14)) { block = 1889; continue; }
            r12 = r5[59];
            block = 1951; continue;
          case 1889:
            r7 = r4[5];
            r25 = r7.jsx;
            r7 = r4[3];
            r24 = r7.default;
            r7 = {style: null, children: null};
            r7.style = r23;
            r7.children = r14;
            r7 = Reflect.apply(r25, r1, [r24, r7]);
            r0 = 57;
            r5[r0] = r23;
            r0 = 58;
            r5[r0] = r14;
            r0 = 59;
            r5[r0] = r7;
            r12 = r7;
          case 1951:
            r7 = r5[60];
            if (!(r7 === r22)) { block = 1973; continue; }
            r7 = r5[61];
            if (!(r7 === r12)) { block = 1973; continue; }
            r14 = r5[62];
            block = 2035; continue;
          case 1973:
            r7 = r4[5];
            r24 = r7.jsx;
            r7 = r4[2];
            r23 = r7.View;
            r7 = {style: null, children: null};
            r7.style = r22;
            r7.children = r12;
            r7 = Reflect.apply(r24, r1, [r23, r7]);
            r0 = 60;
            r5[r0] = r22;
            r0 = 61;
            r5[r0] = r12;
            r0 = 62;
            r5[r0] = r7;
            r14 = r7;
          case 2035:
            r7 = r5[63];
            if (!(r7 === r21)) { block = 2084; continue; }
            r7 = r5[64];
            if (!(r7 === r20)) { block = 2084; continue; }
            r7 = r5[65];
            if (!(r7 === r17)) { block = 2084; continue; }
            r7 = r5[66];
            if (!(r7 === r16)) { block = 2084; continue; }
            r7 = r5[67];
            if (!(r7 === r14)) { block = 2084; continue; }
            r7 = r5[68];
            block = 2207; continue;
          case 2084:
            r12 = r4[5];
            r23 = r12.jsx;
            r12 = r4[4];
            r22 = r12.default;
            r12 = {style: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityHint: null, onPress: null, onLongPress: null, children: null};
            r24 = r18[9];
            r24 = Reflect.apply(r19, r1, [r24]);
            r24 = r24.styles;
            r24 = r24.toolCell;
            r12.style = r24;
            r12.accessibilityLabel = r17;
            r12.accessibilityHint = r16;
            r12.onPress = r20;
            r12.onLongPress = r21;
            r12.children = r14;
            r12 = Reflect.apply(r23, r1, [r22, r12]);
            r0 = 63;
            r5[r0] = r21;
            r0 = 64;
            r5[r0] = r20;
            r0 = 65;
            r5[r0] = r17;
            r0 = 66;
            r5[r0] = r16;
            r0 = 67;
            r5[r0] = r14;
            r0 = 68;
            r5[r0] = r12;
            r7 = r12;
          case 2207:
            r12 = r5[69];
            if (!(r12 === r13)) { block = 2221; continue; }
            r14 = r5[70];
            block = 2247; continue;
          case 2221:
            r12 = "browser.toolbar.menu";
            r12 = Reflect.apply(r13, r1, [r12]);
            r0 = 69;
            r5[r0] = r13;
            r0 = 70;
            r5[r0] = r12;
            r14 = r12;
          case 2247:
            r12 = r5[71];
            if (!(r12 === r6)) { block = 2261; continue; }
            r13 = r5[72];
            block = 2288; continue;
          case 2261:
            r12 = {expanded: null};
            r12.expanded = r6;
            r0 = 71;
            r5[r0] = r6;
            r0 = 72;
            r5[r0] = r12;
            r13 = r12;
          case 2288:
            if (r6) { block = 2298; continue; }
            r6 = r3.text;
            block = 2303; continue;
          case 2298:
            r6 = r3.primary;
          case 2303:
            r3 = r5[73];
            if (!(r3 === r6)) { block = 2317; continue; }
            r12 = r5[74];
            block = 2378; continue;
          case 2317:
            r3 = r4[5];
            r17 = r3.jsx;
            r3 = r18[11];
            r3 = Reflect.apply(r19, r1, [r3]);
            r16 = r3.IconMenuOutline18;
            r3 = {size: 24, color: null};
            r3.color = r6;
            r3 = Reflect.apply(r17, r1, [r16, r3]);
            r0 = 73;
            r5[r0] = r6;
            r0 = 74;
            r5[r0] = r3;
            r12 = r3;
          case 2378:
            r3 = r5[75];
            if (!(r3 === r15)) { block = 2416; continue; }
            r3 = r5[76];
            if (!(r3 === r14)) { block = 2416; continue; }
            r3 = r5[77];
            if (!(r3 === r13)) { block = 2416; continue; }
            r3 = r5[78];
            if (!(r3 === r12)) { block = 2416; continue; }
            r6 = r5[79];
            block = 2528; continue;
          case 2416:
            r3 = r4[5];
            r17 = r3.jsx;
            r3 = r4[4];
            r16 = r3.default;
            r3 = {style: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, onPress: null, children: null};
            r18 = r18[9];
            r18 = Reflect.apply(r19, r1, [r18]);
            r18 = r18.styles;
            r18 = r18.toolCell;
            r3.style = r18;
            r3.accessibilityLabel = r14;
            r3.accessibilityState = r13;
            r3.onPress = r15;
            r3.children = r12;
            r3 = Reflect.apply(r17, r1, [r16, r3]);
            r0 = 75;
            r5[r0] = r15;
            r0 = 76;
            r5[r0] = r14;
            r0 = 77;
            r5[r0] = r13;
            r0 = 78;
            r5[r0] = r12;
            r0 = 79;
            r5[r0] = r3;
            r6 = r3;
          case 2528:
            r3 = r5[80];
            if (!(r3 === r11)) { block = 2582; continue; }
            r3 = r5[81];
            if (!(r3 === r10)) { block = 2582; continue; }
            r3 = r5[82];
            if (!(r3 === r9)) { block = 2582; continue; }
            r3 = r5[83];
            if (!(r3 === r8)) { block = 2582; continue; }
            r3 = r5[84];
            if (!(r3 === r7)) { block = 2582; continue; }
            r3 = r5[85];
            if (!(r3 === r6)) { block = 2582; continue; }
            r3 = r5[86];
            block = 2696; continue;
          case 2582:
            r12 = r4[5];
            r13 = r12.jsxs;
            r4 = r4[2];
            r12 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r8;
            r14 = [];
            r14[0] = r11;
            r14[1] = r10;
            r14[2] = r9;
            r14[3] = r7;
            r14[4] = r6;
            r4.children = r14;
            r4 = Reflect.apply(r13, r1, [r12, r4]);
            r0 = 80;
            r5[r0] = r11;
            r0 = 81;
            r5[r0] = r10;
            r0 = 82;
            r5[r0] = r9;
            r0 = 83;
            r5[r0] = r8;
            r0 = 84;
            r5[r0] = r7;
            r0 = 85;
            r5[r0] = r6;
            r0 = 86;
            r5[r0] = r4;
            r3 = r4;
          case 2696:
            return r3;
        }
      }
    }, env);
  }

  return make2328(void 0);
};
