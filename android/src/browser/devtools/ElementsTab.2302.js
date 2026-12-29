// Metro 2302 · ElementsTab
module.exports = function(H) {
  // F2303
  function make2303(env) {
    return H.capture(function module2302(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make16169(scope);
      scope[7] = make16171(scope);
      scope[8] = make16172(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make16170(scope);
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
      return void 0;
    }, env);
  }

  // F16169 · Line
  function make16169(env) {
    return H.capture(function Line(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r10 = r3[0];
            r9 = r3[1];
            r4 = r9[6];
            r1 = void 0;
            r4 = Reflect.apply(r10, r1, [r4]);
            r4 = r4.c;
            r0 = 13;
            r4 = Reflect.apply(r4, r1, [r0]);
            r11 = r2.label;
            r7 = r2.value;
            r2 = r9[7];
            r2 = Reflect.apply(r10, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r5 = r2.colors;
            r6 = r4[0];
            r2 = r5.textMuted;
            if (!(r6 === r2)) { block = 90; continue; }
            r8 = r4[1];
            block = 159; continue;
          case 90:
            r2 = r9[8];
            r2 = Reflect.apply(r10, r1, [r2]);
            r2 = r2.panelStyles;
            r6 = r2.kvKey;
            r2 = [];
            r2[0] = r6;
            r6 = {color: null};
            r12 = r5.textMuted;
            r6.color = r12;
            r2[1] = r6;
            r6 = r5.textMuted;
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r2;
            r8 = r2;
          case 159:
            r2 = r4[2];
            if (!(r2 === r11)) { block = 181; continue; }
            r2 = r4[3];
            if (!(r2 === r8)) { block = 181; continue; }
            r6 = r4[4];
            block = 247; continue;
          case 181:
            r2 = r3[5];
            r13 = r2.jsx;
            r2 = r3[4];
            r12 = r2.default;
            r2 = {numberOfLines: 1, style: null, children: null};
            r2.style = r8;
            r2.children = r11;
            r2 = Reflect.apply(r13, r1, [r12, r2]);
            r0 = 2;
            r4[r0] = r11;
            r0 = 3;
            r4[r0] = r8;
            r0 = 4;
            r4[r0] = r2;
            r6 = r2;
          case 247:
            r8 = r4[5];
            r2 = r5.text;
            if (!(r8 === r2)) { block = 266; continue; }
            r8 = r4[6];
            block = 336; continue;
          case 266:
            r2 = r9[8];
            r2 = Reflect.apply(r10, r1, [r2]);
            r2 = r2.panelStyles;
            r11 = r2.kvValue;
            r2 = [];
            r2[0] = r11;
            r11 = {color: null};
            r12 = r5.text;
            r11.color = r12;
            r2[1] = r11;
            r5 = r5.text;
            r0 = 5;
            r4[r0] = r5;
            r0 = 6;
            r4[r0] = r2;
            r8 = r2;
          case 336:
            if (r7) { block = 343; continue; }
            r7 = "—";
          case 343:
            r2 = r4[7];
            if (!(r2 === r8)) { block = 365; continue; }
            r2 = r4[8];
            if (!(r2 === r7)) { block = 365; continue; }
            r5 = r4[9];
            block = 427; continue;
          case 365:
            r2 = r3[5];
            r12 = r2.jsx;
            r2 = r3[4];
            r11 = r2.default;
            r2 = {selectable: true, style: null, children: null};
            r2.style = r8;
            r2.children = r7;
            r2 = Reflect.apply(r12, r1, [r11, r2]);
            r0 = 7;
            r4[r0] = r8;
            r0 = 8;
            r4[r0] = r7;
            r0 = 9;
            r4[r0] = r2;
            r5 = r2;
          case 427:
            r2 = r4[10];
            if (!(r2 === r6)) { block = 449; continue; }
            r2 = r4[11];
            if (!(r2 === r5)) { block = 449; continue; }
            r2 = r4[12];
            block = 544; continue;
          case 449:
            r7 = r3[5];
            r8 = r7.jsxs;
            r3 = r3[3];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r9 = r9[8];
            r9 = Reflect.apply(r10, r1, [r9]);
            r9 = r9.panelStyles;
            r9 = r9.kv;
            r3.style = r9;
            r9 = [];
            r9[0] = r6;
            r9[1] = r5;
            r3.children = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 10;
            r4[r0] = r6;
            r0 = 11;
            r4[r0] = r5;
            r0 = 12;
            r4[r0] = r3;
            r2 = r3;
          case 544:
            return r2;
        }
      }
    }, env);
  }

  // F16170 · ElementsTab
  function make16170(env) {
    return H.capture(function ElementsTab() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r11 = H.scope(env);
            r13 = r5[0];
            r12 = r5[1];
            r4 = r12[6];
            r1 = void 0;
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.c;
            r0 = 35;
            r6 = Reflect.apply(r4, r1, [r0]);
            r4 = r12[7];
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r4 = r4.colors;
            r7 = r12[9];
            r7 = Reflect.apply(r13, r1, [r7]);
            r7 = r7.useT;
            r7 = Reflect.apply(r7, r1, []);
            r8 = r12[10];
            r8 = Reflect.apply(r13, r1, [r8]);
            r8 = r8.useDevToolsData;
            r21 = Reflect.apply(r8, r1, []);
            r11[0] = r21;
            r10 = r21.element;
            r9 = r5[2];
            r8 = r9.useState;
            r2 = false;
            r8 = Reflect.apply(r8, r1, [r2]);
            r16 = r8;
            r14 = H.begin(r16);
            r8 = r16;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r8 = r14;
            r2 = r8 === r1;
            r8 = void 0;
            if (r2) { block = 152; continue; }
            r8 = r15;
          case 152:
            r11[1] = r8;
            r15 = void 0;
            if (r2) { block = 186; continue; }
            step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
            r17 = r14;
            r3 = r17 === r1;
            r15 = void 0;
            r2 = r3;
            if (r3) { block = 186; continue; }
            r15 = r16;
            r2 = r3;
          case 186:
            r11[2] = r15;
            if (r2) { block = 196; continue; }
            H.close(r14, false);
          case 196:
            r14 = r9.useState;
            r0 = 0;
            r15 = Reflect.apply(r14, r1, [r0]);
            r16 = r15;
            r14 = H.begin(r16);
            r15 = r16;
            step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
            r17 = r14;
            r2 = r17 === r1;
            r20 = void 0;
            if (r2) { block = 236; continue; }
            r20 = r15;
          case 236:
            r11[3] = r20;
            r15 = void 0;
            if (r2) { block = 270; continue; }
            step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
            r17 = r14;
            r3 = r17 === r1;
            r15 = void 0;
            r2 = r3;
            if (r3) { block = 270; continue; }
            r15 = r16;
            r2 = r3;
          case 270:
            r11[4] = r15;
            if (r2) { block = 280; continue; }
            H.close(r14, false);
          case 280:
            r15 = r6[0];
            r14 = r21.elementAt;
            if (!(r15 === r14)) { block = 300; continue; }
            r14 = r6[1];
            block = 325; continue;
          case 300:
            r15 = make26599(r11);
            r16 = r21.elementAt;
            r6[r0] = r16;
            r0 = 1;
            r6[r0] = r15;
            r14 = r15;
          case 325:
            r16 = r6[2];
            r23 = globalThis;
            r18 = H.globalValue("Symbol");
            r15 = r18.for;
            r17 = "react.memo_cache_sentinel";
            r15 = Reflect.apply(r15, r18, [r17]);
            if (r16 === r15) { block = 361; continue; }
            r18 = r6[2];
            block = 376; continue;
          case 361:
            r15 = make26600(r11);
            r0 = 2;
            r6[r0] = r15;
            r18 = r15;
          case 376:
            r16 = r6[3];
            r15 = r21.elementAt;
            if (!(r16 === r15)) { block = 416; continue; }
            r15 = r6[4];
            if (!(r15 === r20)) { block = 416; continue; }
            r15 = r6[5];
            if (!(r15 === r8)) { block = 416; continue; }
            r16 = r6[6];
            r15 = r6[7];
            block = 490; continue;
          case 416:
            r11 = make26601(r11);
            r22 = r21.elementAt;
            r19 = [];
            r19[0] = r22;
            r19[1] = r20;
            r19[2] = r8;
            r21 = r21.elementAt;
            r0 = 3;
            r6[r0] = r21;
            r0 = 4;
            r6[r0] = r20;
            r0 = 5;
            r6[r0] = r8;
            r0 = 6;
            r6[r0] = r11;
            r0 = 7;
            r6[r0] = r19;
            r15 = r19;
            r16 = r11;
          case 490:
            r11 = r9.useEffect;
            r11 = Reflect.apply(r11, r1, [r16, r15]);
            r15 = r6[8];
            r16 = H.globalValue("Symbol");
            r11 = r16.for;
            r11 = Reflect.apply(r11, r16, [r17]);
            if (r15 === r11) { block = 531; continue; }
            r15 = r6[8];
            block = 545; continue;
          case 531:
            r11 = [];
            r0 = 8;
            r6[r0] = r11;
            r15 = r11;
          case 545:
            r11 = r9.useEffect;
            r9 = r5[7];
            r9 = Reflect.apply(r11, r1, [r9, r15]);
            r9 = r6[9];
            if (!(r9 === r8)) { block = 593; continue; }
            r9 = r6[10];
            if (!(r9 === r14)) { block = 593; continue; }
            r9 = r6[11];
            if (!(r9 === r7)) { block = 593; continue; }
            r11 = r6[12];
            block = 719; continue;
          case 593:
            r9 = r5[5];
            r17 = r9.jsx;
            r9 = r12[8];
            r9 = Reflect.apply(r13, r1, [r9]);
            r16 = r9.PanelButton;
            if (r8) { block = 655; continue; }
            r9 = {label: null, onPress: null, tone: "primary"};
            r15 = "browser.devtools.elements.startPick";
            r15 = Reflect.apply(r7, r1, [r15]);
            r9.label = r15;
            r9.onPress = r14;
            r9 = Reflect.apply(r17, r1, [r16, r9]);
            block = 688; continue;
          case 655:
            r15 = {label: null, onPress: null, tone: "danger"};
            r19 = "browser.devtools.elements.stopPick";
            r19 = Reflect.apply(r7, r1, [r19]);
            r15.label = r19;
            r15.onPress = r18;
            r9 = Reflect.apply(r17, r1, [r16, r15]);
          case 688:
            r0 = 9;
            r6[r0] = r8;
            r0 = 10;
            r6[r0] = r14;
            r0 = 11;
            r6[r0] = r7;
            r0 = 12;
            r6[r0] = r9;
            r11 = r9;
          case 719:
            if (r8) { block = 729; continue; }
            r9 = r4.textMuted;
            block = 734; continue;
          case 729:
            r9 = r4.primary;
          case 734:
            r4 = r6[13];
            if (!(r4 === r9)) { block = 748; continue; }
            r14 = r6[14];
            block = 811; continue;
          case 748:
            r4 = r12[8];
            r4 = Reflect.apply(r13, r1, [r4]);
            r4 = r4.panelStyles;
            r15 = r4.hint;
            r4 = [];
            r4[0] = r15;
            r15 = {paddingBottom: 0, color: null};
            r15.color = r9;
            r4[1] = r15;
            r0 = 13;
            r6[r0] = r9;
            r0 = 14;
            r6[r0] = r4;
            r14 = r4;
          case 811:
            r4 = r6[15];
            if (!(r4 === r8)) { block = 833; continue; }
            r4 = r6[16];
            if (!(r4 === r7)) { block = 833; continue; }
            r9 = r6[17];
            block = 880; continue;
          case 833:
            if (r8) { block = 847; continue; }
            r4 = "browser.devtools.elements.promptIdle";
            r4 = Reflect.apply(r7, r1, [r4]);
            block = 856; continue;
          case 847:
            r15 = "browser.devtools.elements.promptPicking";
            r4 = Reflect.apply(r7, r1, [r15]);
          case 856:
            r0 = 15;
            r6[r0] = r8;
            r0 = 16;
            r6[r0] = r7;
            r0 = 17;
            r6[r0] = r4;
            r9 = r4;
          case 880:
            r4 = r6[18];
            if (!(r4 === r14)) { block = 902; continue; }
            r4 = r6[19];
            if (!(r4 === r9)) { block = 902; continue; }
            r8 = r6[20];
            block = 964; continue;
          case 902:
            r4 = r5[5];
            r16 = r4.jsx;
            r4 = r5[4];
            r15 = r4.default;
            r4 = {style: null, children: null};
            r4.style = r14;
            r4.children = r9;
            r4 = Reflect.apply(r16, r1, [r15, r4]);
            r0 = 18;
            r6[r0] = r14;
            r0 = 19;
            r6[r0] = r9;
            r0 = 20;
            r6[r0] = r4;
            r8 = r4;
          case 964:
            r4 = r6[21];
            if (!(r4 === r11)) { block = 986; continue; }
            r4 = r6[22];
            if (!(r4 === r8)) { block = 986; continue; }
            r9 = r6[23];
            block = 1081; continue;
          case 986:
            r4 = r5[5];
            r15 = r4.jsxs;
            r4 = r5[3];
            r14 = r4.View;
            r4 = {style: null, children: null};
            r16 = r12[8];
            r16 = Reflect.apply(r13, r1, [r16]);
            r16 = r16.panelStyles;
            r16 = r16.toolbar;
            r4.style = r16;
            r16 = [];
            r16[0] = r11;
            r16[1] = r8;
            r4.children = r16;
            r4 = Reflect.apply(r15, r1, [r14, r4]);
            r0 = 21;
            r6[r0] = r11;
            r0 = 22;
            r6[r0] = r8;
            r0 = 23;
            r6[r0] = r4;
            r9 = r4;
          case 1081:
            r4 = r6[24];
            if (!(r4 === r10)) { block = 1106; continue; }
            r4 = r6[25];
            if (!(r4 === r7)) { block = 1106; continue; }
            r8 = r6[26];
            block = 2197; continue;
          case 1106:
            r16 = r5[5];
            r14 = r16.jsx;
            r15 = r5[3];
            r11 = r15.ScrollView;
            r4 = {style: null, contentContainerStyle: null, children: null};
            r17 = r12[8];
            r17 = Reflect.apply(r13, r1, [r17]);
            r17 = r17.panelStyles;
            r17 = r17.list;
            r4.style = r17;
            r17 = r12[8];
            r17 = Reflect.apply(r13, r1, [r17]);
            r17 = r17.panelStyles;
            r17 = r17.listContent;
            r4.contentContainerStyle = r17;
            r2 = null;
            if (r10 === r2) { block = 2118; continue; }
            r18 = r16.jsxs;
            r17 = r15.View;
            r15 = {children: null};
            r21 = r16.jsx;
            r19 = r12[8];
            r19 = Reflect.apply(r13, r1, [r19]);
            r20 = r19.PanelSection;
            r19 = {title: null};
            r22 = "browser.devtools.elements.node";
            r22 = Reflect.apply(r7, r1, [r22]);
            r19.title = r22;
            r20 = Reflect.apply(r21, r1, [r20, r19]);
            r19 = [];
            r19[0] = r20;
            r21 = r16.jsx;
            r22 = r5[6];
            r20 = {label: null, value: null};
            r24 = "browser.devtools.elements.tag";
            r24 = Reflect.apply(r7, r1, [r24]);
            r20.label = r24;
            r24 = r10.tag;
            r20.value = r24;
            r20 = Reflect.apply(r21, r1, [r22, r20]);
            r19[1] = r20;
            r21 = r16.jsx;
            r20 = {label: "id", value: null};
            r24 = r10.id;
            r20.value = r24;
            r20 = Reflect.apply(r21, r1, [r22, r20]);
            r19[2] = r20;
            r21 = r16.jsx;
            r20 = {label: "class", value: null};
            r24 = r10.className;
            r20.value = r24;
            r20 = Reflect.apply(r21, r1, [r22, r20]);
            r19[3] = r20;
            r21 = r16.jsx;
            r20 = {label: null, value: null};
            r24 = "browser.devtools.elements.text";
            r24 = Reflect.apply(r7, r1, [r24]);
            r20.label = r24;
            r24 = r10.text;
            r20.value = r24;
            r20 = Reflect.apply(r21, r1, [r22, r20]);
            r19[4] = r20;
            r24 = r16.jsx;
            r20 = r12[8];
            r20 = Reflect.apply(r13, r1, [r20]);
            r21 = r20.PanelSection;
            r20 = {title: null};
            r25 = "browser.devtools.elements.size";
            r25 = Reflect.apply(r7, r1, [r25]);
            r20.title = r25;
            r20 = Reflect.apply(r24, r1, [r21, r20]);
            r19[5] = r20;
            r21 = r16.jsx;
            r20 = {label: null, value: null};
            r24 = "browser.devtools.elements.position";
            r24 = Reflect.apply(r7, r1, [r24]);
            r20.label = r24;
            r24 = r10.rect;
            r28 = r24.x;
            r24 = r10.rect;
            r27 = r24.y;
            r24 = H.globalValue("HermesInternal");
            r26 = r24.concat;
            r25 = " · y ";
            r24 = "x ";
            r24 = Reflect.apply(r26, r24, [r28, r25, r27]);
            r20.value = r24;
            r20 = Reflect.apply(r21, r1, [r22, r20]);
            r19[6] = r20;
            r21 = r16.jsx;
            r20 = {label: null, value: null};
            r24 = "browser.devtools.elements.dimensions";
            r24 = Reflect.apply(r7, r1, [r24]);
            r20.label = r24;
            r24 = r10.rect;
            r27 = r24.width;
            r24 = r10.rect;
            r26 = r24.height;
            r23 = H.globalValue("HermesInternal");
            r25 = r23.concat;
            r24 = " × ";
            r23 = "";
            r23 = Reflect.apply(r25, r23, [r27, r24, r26]);
            r20.value = r23;
            r20 = Reflect.apply(r21, r1, [r22, r20]);
            r19[7] = r20;
            r23 = r16.jsx;
            r20 = r12[8];
            r20 = Reflect.apply(r13, r1, [r20]);
            r21 = r20.PanelSection;
            r20 = {title: null};
            r24 = "browser.devtools.elements.boxModel";
            r24 = Reflect.apply(r7, r1, [r24]);
            r20.title = r24;
            r20 = Reflect.apply(r23, r1, [r21, r20]);
            r19[8] = r20;
            r21 = r16.jsx;
            r20 = {label: "margin", value: null};
            r23 = r10.box;
            r23 = r23.margin;
            r20.value = r23;
            r20 = Reflect.apply(r21, r1, [r22, r20]);
            r19[9] = r20;
            r21 = r16.jsx;
            r20 = {label: "border", value: null};
            r23 = r10.box;
            r23 = r23.border;
            r20.value = r23;
            r20 = Reflect.apply(r21, r1, [r22, r20]);
            r19[10] = r20;
            r21 = r16.jsx;
            r20 = {label: "padding", value: null};
            r23 = r10.box;
            r23 = r23.padding;
            r20.value = r23;
            r20 = Reflect.apply(r21, r1, [r22, r20]);
            r19[11] = r20;
            r21 = r16.jsx;
            r20 = {label: "content", value: null};
            r23 = r10.box;
            r23 = r23.content;
            r20.value = r23;
            r20 = Reflect.apply(r21, r1, [r22, r20]);
            r19[12] = r20;
            r23 = r16.jsx;
            r20 = r12[8];
            r20 = Reflect.apply(r13, r1, [r20]);
            r21 = r20.PanelSection;
            r20 = {title: null};
            r24 = "browser.devtools.elements.computed";
            r24 = Reflect.apply(r7, r1, [r24]);
            r20.title = r24;
            r20 = Reflect.apply(r23, r1, [r21, r20]);
            r19[13] = r20;
            r21 = r16.jsx;
            r20 = {label: "display", value: null};
            r23 = r10.styles;
            r23 = r23.display;
            r20.value = r23;
            r20 = Reflect.apply(r21, r1, [r22, r20]);
            r19[14] = r20;
            r21 = r16.jsx;
            r20 = {label: "position", value: null};
            r23 = r10.styles;
            r23 = r23.position;
            r20.value = r23;
            r20 = Reflect.apply(r21, r1, [r22, r20]);
            r19[15] = r20;
            r21 = r16.jsx;
            r20 = {label: "font-size", value: null};
            r23 = r10.styles;
            r23 = r23.fontSize;
            r20.value = r23;
            r20 = Reflect.apply(r21, r1, [r22, r20]);
            r19[16] = r20;
            r21 = r16.jsx;
            r20 = {label: "color", value: null};
            r23 = r10.styles;
            r23 = r23.color;
            r20.value = r23;
            r20 = Reflect.apply(r21, r1, [r22, r20]);
            r19[17] = r20;
            r21 = r16.jsx;
            r20 = {label: "background", value: null};
            r23 = r10.styles;
            r23 = r23.background;
            r20.value = r23;
            r20 = Reflect.apply(r21, r1, [r22, r20]);
            r19[18] = r20;
            r15.children = r19;
            r15 = Reflect.apply(r18, r1, [r17, r15]);
            block = 2163; continue;
          case 2118:
            r18 = r16.jsx;
            r16 = r12[8];
            r16 = Reflect.apply(r13, r1, [r16]);
            r17 = r16.PanelEmpty;
            r16 = {text: null};
            r19 = "browser.devtools.elements.empty";
            r19 = Reflect.apply(r7, r1, [r19]);
            r16.text = r19;
            r15 = Reflect.apply(r18, r1, [r17, r16]);
          case 2163:
            r4.children = r15;
            r4 = Reflect.apply(r14, r1, [r11, r4]);
            r0 = 24;
            r6[r0] = r10;
            r0 = 25;
            r6[r0] = r7;
            r0 = 26;
            r6[r0] = r4;
            r8 = r4;
          case 2197:
            r4 = r6[27];
            if (!(r4 === r7)) { block = 2211; continue; }
            r10 = r6[28];
            block = 2237; continue;
          case 2211:
            r4 = "browser.devtools.elements.hint";
            r4 = Reflect.apply(r7, r1, [r4]);
            r0 = 27;
            r6[r0] = r7;
            r0 = 28;
            r6[r0] = r4;
            r10 = r4;
          case 2237:
            r4 = r6[29];
            if (!(r4 === r10)) { block = 2251; continue; }
            r7 = r6[30];
            block = 2308; continue;
          case 2251:
            r4 = r5[5];
            r14 = r4.jsx;
            r4 = r12[8];
            r4 = Reflect.apply(r13, r1, [r4]);
            r11 = r4.PanelHint;
            r4 = {text: null};
            r4.text = r10;
            r4 = Reflect.apply(r14, r1, [r11, r4]);
            r0 = 29;
            r6[r0] = r10;
            r0 = 30;
            r6[r0] = r4;
            r7 = r4;
          case 2308:
            r4 = r6[31];
            if (!(r4 === r9)) { block = 2338; continue; }
            r4 = r6[32];
            if (!(r4 === r8)) { block = 2338; continue; }
            r4 = r6[33];
            if (!(r4 === r7)) { block = 2338; continue; }
            r4 = r6[34];
            block = 2443; continue;
          case 2338:
            r10 = r5[5];
            r11 = r10.jsxs;
            r5 = r5[3];
            r10 = r5.View;
            r5 = {style: null, children: null};
            r12 = r12[8];
            r12 = Reflect.apply(r13, r1, [r12]);
            r12 = r12.panelStyles;
            r12 = r12.body;
            r5.style = r12;
            r12 = [];
            r12[0] = r9;
            r12[1] = r8;
            r12[2] = r7;
            r5.children = r12;
            r5 = Reflect.apply(r11, r1, [r10, r5]);
            r0 = 31;
            r6[r0] = r9;
            r0 = 32;
            r6[r0] = r8;
            r0 = 33;
            r6[r0] = r7;
            r0 = 34;
            r6[r0] = r5;
            r4 = r5;
          case 2443:
            return r4;
        }
      }
    }, env);
  }

  // F16171 · _temp2
  function make16171(env) {
    return H.capture(function _temp2() {
      return env[8];
    }, env);
  }

  // F16172 · _temp
  function make16172(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_sendDevToolsCommand = value4.sendDevToolsCommand;
      const value5 = value2[11];
      const value6 = value(value5);
      const get_devtoolsCancelPickScript = value6.devtoolsCancelPickScript;
      const value7 = get_devtoolsCancelPickScript();
      get_sendDevToolsCommand(value7);
      return void 0;
    }, env);
  }

  // F26599 · t0
  function make26599(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r4 = r2[0];
      r2 = r2[1];
      r3 = r2[11];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.sendDevToolsCommand;
      r2 = r2[11];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.devtoolsPickScript;
      r2 = Reflect.apply(r2, r0, []);
      r2 = Reflect.apply(r3, r0, [r2]);
      if (!(r2)) {
        return r0;
      }
      r2 = env;
      r4 = r2[4];
      r3 = r2[0];
      r3 = r3.elementAt;
      r3 = Reflect.apply(r4, r0, [r3]);
      r2 = r2[2];
      r1 = true;
      r2 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F26600 · t1
  function make26600(env) {
    return H.capture(function t1() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_sendDevToolsCommand = value4.sendDevToolsCommand;
      const value5 = value2[11];
      const value6 = value(value5);
      const get_devtoolsCancelPickScript = value6.devtoolsCancelPickScript;
      const value7 = get_devtoolsCancelPickScript();
      get_sendDevToolsCommand(value7);
      const value8 = env[2];
      value8(false);
      return void 0;
    }, env);
  }

  // F26601 · t2
  function make26601(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r3 = r2[1];
      if (r3) {
        r3 = r2[0];
        r4 = r3.elementAt;
        r3 = r2[3];
        if (!(r4 === r3)) {
          r2 = r2[2];
          r1 = false;
          r0 = void 0;
          r2 = Reflect.apply(r2, r0, [r1]);
          return r0;
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2303(void 0);
};
