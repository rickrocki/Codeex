// Metro 2295 · ConsoleTab
module.exports = function(H) {
  // F2296
  function make2296(env) {
    return H.capture(function module2295(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make16124(scope);
      scope[9] = make16125(scope);
      scope[10] = make16126(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make16123(scope);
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
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const value13 = [];
      const value14 = {key: "all", label: "All"};
      value13[0] = value14;
      const value15 = {key: "log", label: "log"};
      value13[1] = value15;
      const value16 = {key: "info", label: "info"};
      value13[2] = value16;
      const value17 = {key: "warn", label: "warn"};
      value13[3] = value17;
      const value18 = {key: "error", label: "error"};
      value13[4] = value18;
      const value19 = {key: "debug", label: "debug"};
      value13[5] = value19;
      scope[7] = value13;
      return void 0;
    }, env);
  }

  // F16123 · ConsoleTab
  function make16123(env) {
    return H.capture(function ConsoleTab() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = env;
              r0 = H.scope(env);
              r10 = void 0;
              r25 = void 0;
              r22 = void 0;
              r5 = r11[0];
              r2 = r11[1];
              r1 = r2[7];
              r1 = Reflect.apply(r5, r10, [r1]);
              r3 = r1.c;
              r1 = 72;
              r3 = Reflect.apply(r3, r10, [r1]);
              r1 = r2[8];
              r1 = Reflect.apply(r5, r10, [r1]);
              r1 = r1.useTheme;
              r1 = Reflect.apply(r1, r10, []);
              r1 = r1.colors;
              r0[0] = r1;
              r4 = r2[9];
              r4 = Reflect.apply(r5, r10, [r4]);
              r4 = r4.useT;
              r4 = Reflect.apply(r4, r10, []);
              r2 = r2[10];
              r2 = Reflect.apply(r5, r10, [r2]);
              r2 = r2.useDevToolsData;
              r2 = Reflect.apply(r2, r10, []);
              r5 = r11[2];
              r6 = r5.useState;
              r8 = "all";
              r7 = Reflect.apply(r6, r10, [r8]);
              r13 = r7;
              r6 = H.begin(r13);
              r7 = r13;
              step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
              r7 = r6;
              r9 = r7 === r10;
              r7 = void 0;
              if (r9) { block = 152; continue; }
              r7 = r12;
            case 152:
              handler = -1;
              r0[1] = r7;
              r12 = void 0;
              if (r9) { block = 186; continue; }
              step = H.next(r6); if (step) { r14 = step.value; } else { r6 = r14 = void 0; };
              r13 = r6;
              r13 = r13 === r10;
              r12 = void 0;
              r9 = r13;
              if (r13) { block = 186; continue; }
              r12 = r14;
              r9 = r13;
            case 186:
              handler = -1;
              r0[2] = r12;
              if (r9) { block = 196; continue; }
              H.close(r6, false);
            case 196:
              handler = -1;
              r6 = r5.useState;
              r24 = "";
              r9 = Reflect.apply(r6, r10, [r24]);
              r12 = r9;
              r6 = H.begin(r12);
              r9 = r12;
              step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
              r9 = r6;
              r9 = r9 === r10;
              r18 = void 0;
              if (r9) { block = 238; continue; }
              r18 = r13;
            case 238:
              handler = -1;
              r0[3] = r18;
              r23 = void 0;
              if (r9) { block = 272; continue; }
              step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
              r12 = r6;
              r12 = r12 === r10;
              r23 = void 0;
              r9 = r12;
              if (r12) { block = 272; continue; }
              r23 = r13;
              r9 = r12;
            case 272:
              handler = -1;
              r0[4] = r23;
              if (r9) { block = 282; continue; }
              H.close(r6, false);
            case 282:
              handler = -1;
              r5 = r5.useRef;
              r12 = null;
              r13 = Reflect.apply(r5, r10, [r12]);
              r0[5] = r13;
              r6 = r3[0];
              r5 = r2.errors;
              if (!(r6 === r5)) { block = 335; continue; }
              r6 = r3[1];
              r5 = r2.logs;
              if (!(r6 === r5)) { block = 335; continue; }
              r14 = r3[2];
              block = 771; continue;
            case 335:
              handler = -1;
              r5 = [];
              r6 = r2.logs;
              r16 = r6;
              r9 = H.begin(r16);
              r15 = " ";
              r6 = "error";
            case 359:
              handler = -1;
              r17 = r16;
              step = H.next(r9); if (step) { r20 = step.value; } else { r9 = r20 = void 0; };
              r17 = r9;
              if (r17 === r10) { block = 465; continue; }
              handler = 458;
              r19 = r5.push;
              r17 = {key: null, time: null, level: null, text: null, error: null};
              r21 = r20.id;
              r17.key = r21;
              r21 = r20.time;
              r17.time = r21;
              r21 = r20.level;
              r17.level = r21;
              r26 = r20.args;
              r21 = r26.join;
              r21 = Reflect.apply(r21, r26, [r15]);
              r17.text = r21;
              r20 = r20.level;
              r20 = r20 === r6;
              r17.error = r20;
              r17 = Reflect.apply(r19, r5, [r17]);
              block = 359; continue;
            case 458:
              handler = -1;
              r6 = caught;
              H.close(r9, true);
              throw r6;
            case 465:
              handler = -1;
              r6 = r2.errors;
              r21 = r6;
              r9 = H.begin(r21);
              r20 = globalThis;
              r19 = "\n";
              r17 = "Unhandled rejection: ";
              r16 = "rejection";
              r15 = ":";
              r6 = " @ ";
            case 505:
              handler = -1;
              r26 = r21;
              step = H.next(r9); if (step) { r26 = step.value; } else { r9 = r26 = void 0; };
              r27 = r9;
              if (r27 === r10) { block = 722; continue; }
              handler = 715;
              r25 = r26;
              r27 = r26.source;
              r26 = r24;
              if (!r27) { block = 568; continue; }
              r27 = r25;
              r29 = r27.source;
              r28 = r27.line;
              r27 = H.globalValue("HermesInternal");
              r27 = r27.concat;
              r26 = Reflect.apply(r27, r6, [r29, r15, r28]);
            case 568:
              handler = 715;
              r22 = r26;
              r27 = r5.push;
              r26 = {key: null, time: null, level: "error", text: null, error: true};
              r28 = r25;
              r29 = r28.id;
              r26.key = r29;
              r29 = r28.time;
              r26.time = r29;
              r28 = r28.kind;
              r32 = r24;
              if (!(r28 === r16)) { block = 623; continue; }
              r32 = r17;
            case 623:
              handler = 715;
              r28 = r25;
              r31 = r28.message;
              r30 = r22;
              r28 = r28.stack;
              r29 = r24;
              if (!r28) { block = 671; continue; }
              r28 = r25;
              r33 = r28.stack;
              r28 = H.globalValue("HermesInternal");
              r28 = r28.concat;
              r29 = Reflect.apply(r28, r19, [r33]);
            case 671:
              handler = 715;
              r28 = H.globalValue("HermesInternal");
              r28 = r28.concat;
              r38 = r24;
              r37 = r32;
              r36 = r31;
              r35 = r30;
              r34 = r29;
              r28 = Reflect.apply(r28, r38, [r37, r36, r35, r34]);
              r26.text = r28;
              r26 = Reflect.apply(r27, r5, [r26]);
              block = 505; continue;
            case 715:
              handler = -1;
              r6 = caught;
              H.close(r9, true);
              throw r6;
            case 722:
              handler = -1;
              r9 = r5.sort;
              r6 = r11[10];
              r6 = Reflect.apply(r9, r5, [r6]);
              r9 = r2.errors;
              r6 = 0;
              r3[r6] = r9;
              r9 = r2.logs;
              r6 = 1;
              r3[r6] = r9;
              r6 = 2;
              r3[r6] = r5;
              r14 = r5;
            case 771:
              handler = -1;
              r5 = r3[3];
              if (!(r5 === r14)) { block = 793; continue; }
              r5 = r3[4];
              if (!(r5 === r7)) { block = 793; continue; }
              r5 = r3[5];
              block = 839; continue;
            case 793:
              handler = -1;
              r6 = r14;
              if (r7 === r8) { block = 815; continue; }
              r9 = r14.filter;
              r8 = make26589(r0);
              r6 = Reflect.apply(r9, r14, [r8]);
            case 815:
              handler = -1;
              r8 = 3;
              r3[r8] = r14;
              r8 = 4;
              r3[r8] = r7;
              r8 = 5;
              r3[r8] = r6;
              r5 = r6;
            case 839:
              handler = -1;
              r0[6] = r5;
              r6 = r3[6];
              if (!(r6 === r14)) { block = 857; continue; }
              r8 = r3[7];
              block = 951; continue;
            case 857:
              handler = -1;
              r6 = {all: null};
              r9 = r14.length;
              r6.all = r9;
              r17 = r14;
              r15 = H.begin(r17);
              r16 = 1;
            case 881:
              handler = -1;
              r19 = r17;
              step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
              r20 = r15;
              if (r20 === r10) { block = 934; continue; }
              handler = 927;
              r20 = r19.level;
              r19 = r19.level;
              r19 = r6[r19];
              if (!(r19 == r12)) { block = 917; continue; }
              r19 = 0;
            case 917:
              handler = 927;
              r19 = r19 + r16;
              r6[r20] = r19;
              block = 881; continue;
            case 927:
              handler = -1;
              r9 = caught;
              H.close(r15, true);
              throw r9;
            case 934:
              handler = -1;
              r9 = 6;
              r3[r9] = r14;
              r9 = 7;
              r3[r9] = r6;
              r8 = r6;
            case 951:
              handler = -1;
              r0[7] = r8;
              r9 = r3[8];
              r6 = r1.error;
              if (!(r9 === r6)) { block = 1027; continue; }
              r9 = r3[9];
              r6 = r1.primary;
              if (!(r9 === r6)) { block = 1027; continue; }
              r9 = r3[10];
              r6 = r1.text;
              if (!(r9 === r6)) { block = 1027; continue; }
              r9 = r3[11];
              r6 = r1.textMuted;
              if (!(r9 === r6)) { block = 1027; continue; }
              r9 = r3[12];
              r6 = r1.warn;
              if (!(r9 === r6)) { block = 1027; continue; }
              r9 = r3[13];
              block = 1103; continue;
            case 1027:
              handler = -1;
              r6 = make26590(r0);
              r15 = r1.error;
              r14 = 8;
              r3[r14] = r15;
              r15 = r1.primary;
              r14 = 9;
              r3[r14] = r15;
              r15 = r1.text;
              r14 = 10;
              r3[r14] = r15;
              r15 = r1.textMuted;
              r14 = 11;
              r3[r14] = r15;
              r15 = r1.warn;
              r14 = 12;
              r3[r14] = r15;
              r14 = 13;
              r3[r14] = r6;
              r9 = r6;
            case 1103:
              handler = -1;
              r0[8] = r9;
              r6 = r3[14];
              if (!(r6 === r5)) { block = 1121; continue; }
              r14 = r3[15];
              block = 1143; continue;
            case 1121:
              handler = -1;
              r6 = make26591(r0);
              r15 = 14;
              r3[r15] = r5;
              r15 = 15;
              r3[r15] = r6;
              r14 = r6;
            case 1143:
              handler = -1;
              r25 = r11[8];
              r6 = r3[16];
              if (!(r6 === r18)) { block = 1161; continue; }
              r20 = r3[17];
              block = 1183; continue;
            case 1161:
              handler = -1;
              r6 = make26592(r0);
              r15 = 16;
              r3[r15] = r18;
              r15 = 17;
              r3[r15] = r6;
              r20 = r6;
            case 1183:
              handler = -1;
              r17 = r2.evaluation;
              r2 = r3[18];
              if (!(r2 === r8)) { block = 1211; continue; }
              r2 = r3[19];
              if (!(r2 === r7)) { block = 1211; continue; }
              r21 = r3[20];
              block = 1254; continue;
            case 1211:
              handler = -1;
              r15 = r11[7];
              r6 = r15.map;
              r2 = make26593(r0);
              r2 = Reflect.apply(r6, r15, [r2]);
              r6 = 18;
              r3[r6] = r8;
              r6 = 19;
              r3[r6] = r7;
              r6 = 20;
              r3[r6] = r2;
              r21 = r2;
            case 1254:
              handler = -1;
              r7 = r3[21];
              r2 = globalThis;
              r8 = H.globalValue("Symbol");
              r6 = r8.for;
              r16 = "react.memo_cache_sentinel";
              r6 = Reflect.apply(r6, r8, [r16]);
              if (r7 === r6) { block = 1290; continue; }
              r26 = r3[21];
              block = 1344; continue;
            case 1290:
              handler = -1;
              r6 = r11[6];
              r8 = r6.jsx;
              r6 = r11[3];
              r7 = r6.View;
              r6 = {style: null};
              r15 = {flex: 1};
              r6.style = r15;
              r6 = Reflect.apply(r8, r10, [r7, r6]);
              r7 = 21;
              r3[r7] = r6;
              r26 = r6;
            case 1344:
              handler = -1;
              r6 = r5.length;
              r15 = 0;
              r8 = r6 === r15;
              r6 = r3[22];
              if (!(r6 === r14)) { block = 1377; continue; }
              r6 = r3[23];
              if (!(r6 === r8)) { block = 1377; continue; }
              r19 = r3[24];
              block = 1457; continue;
            case 1377:
              handler = -1;
              r6 = r11[6];
              r22 = r6.jsx;
              r7 = r11[0];
              r6 = r11[1];
              r6 = r6[12];
              r6 = Reflect.apply(r7, r10, [r6]);
              r7 = r6.PanelButton;
              r6 = {label: "Copy all", onPress: null, disabled: null};
              r6.onPress = r14;
              r6.disabled = r8;
              r6 = Reflect.apply(r22, r10, [r7, r6]);
              r7 = 22;
              r3[r7] = r14;
              r7 = 23;
              r3[r7] = r8;
              r7 = 24;
              r3[r7] = r6;
              r19 = r6;
            case 1457:
              handler = -1;
              r6 = r5.length;
              r8 = r6 === r15;
              r6 = r3[25];
              if (!(r6 === r8)) { block = 1480; continue; }
              r14 = r3[26];
              block = 1553; continue;
            case 1480:
              handler = -1;
              r6 = r11[6];
              r22 = r6.jsx;
              r7 = r11[0];
              r6 = r11[1];
              r6 = r6[12];
              r6 = Reflect.apply(r7, r10, [r6]);
              r7 = r6.PanelButton;
              r6 = {label: "Clear", onPress: null, disabled: null, tone: "danger"};
              r6.onPress = r25;
              r6.disabled = r8;
              r6 = Reflect.apply(r22, r10, [r7, r6]);
              r7 = 25;
              r3[r7] = r8;
              r7 = 26;
              r3[r7] = r6;
              r14 = r6;
            case 1553:
              handler = -1;
              r6 = r3[27];
              if (!(r6 === r21)) { block = 1583; continue; }
              r6 = r3[28];
              if (!(r6 === r19)) { block = 1583; continue; }
              r6 = r3[29];
              if (!(r6 === r14)) { block = 1583; continue; }
              r8 = r3[30];
              block = 1701; continue;
            case 1583:
              handler = -1;
              r6 = r11[6];
              r22 = r6.jsxs;
              r6 = r11[3];
              r7 = r6.View;
              r6 = {style: null, children: null};
              r27 = r11[0];
              r25 = r11[1];
              r25 = r25[12];
              r25 = Reflect.apply(r27, r10, [r25]);
              r25 = r25.panelStyles;
              r25 = r25.toolbar;
              r6.style = r25;
              r25 = [];
              r25[0] = r21;
              r25[1] = r26;
              r25[2] = r19;
              r25[3] = r14;
              r6.children = r25;
              r6 = Reflect.apply(r22, r10, [r7, r6]);
              r7 = 27;
              r3[r7] = r21;
              r7 = 28;
              r3[r7] = r19;
              r7 = 29;
              r3[r7] = r14;
              r7 = 30;
              r3[r7] = r6;
              r8 = r6;
            case 1701:
              handler = -1;
              r7 = r3[31];
              r14 = H.globalValue("Symbol");
              r6 = r14.for;
              r6 = Reflect.apply(r6, r14, [r16]);
              if (r7 === r6) { block = 1731; continue; }
              r21 = r3[31];
              block = 1791; continue;
            case 1731:
              handler = -1;
              r7 = r11[0];
              r6 = r11[1];
              r6 = r6[12];
              r6 = Reflect.apply(r7, r10, [r6]);
              r6 = r6.panelStyles;
              r7 = r6.row;
              r6 = [];
              r6[0] = r7;
              r7 = {paddingHorizontal: 10, paddingBottom: 6};
              r6[1] = r7;
              r7 = 31;
              r3[r7] = r6;
              r21 = r6;
            case 1791:
              handler = -1;
              r7 = r3[32];
              r6 = r1.border;
              if (!(r7 === r6)) { block = 1840; continue; }
              r7 = r3[33];
              r6 = r1.sunkenBg;
              if (!(r7 === r6)) { block = 1840; continue; }
              r7 = r3[34];
              r6 = r1.text;
              if (!(r7 === r6)) { block = 1840; continue; }
              r14 = r3[35];
              block = 1966; continue;
            case 1840:
              handler = -1;
              r7 = r11[0];
              r6 = r11[1];
              r6 = r6[12];
              r6 = Reflect.apply(r7, r10, [r6]);
              r6 = r6.panelStyles;
              r7 = r6.input;
              r6 = [];
              r6[0] = r7;
              r7 = {color: null, borderColor: null, backgroundColor: null};
              r19 = r1.text;
              r7.color = r19;
              r19 = r1.border;
              r7.borderColor = r19;
              r19 = r1.sunkenBg;
              r7.backgroundColor = r19;
              r6[1] = r7;
              r19 = r1.border;
              r7 = 32;
              r3[r7] = r19;
              r19 = r1.sunkenBg;
              r7 = 33;
              r3[r7] = r19;
              r19 = r1.text;
              r7 = 34;
              r3[r7] = r19;
              r7 = 35;
              r3[r7] = r6;
              r14 = r6;
            case 1966:
              handler = -1;
              r7 = r3[36];
              r6 = r1.placeholder;
              if (!(r7 === r6)) { block = 2009; continue; }
              r6 = r3[37];
              if (!(r6 === r18)) { block = 2009; continue; }
              r6 = r3[38];
              if (!(r6 === r20)) { block = 2009; continue; }
              r6 = r3[39];
              if (!(r6 === r14)) { block = 2009; continue; }
              r19 = r3[40];
              block = 2111; continue;
            case 2009:
              handler = -1;
              r6 = r11[6];
              r22 = r6.jsx;
              r6 = r11[5];
              r7 = r6.default;
              r6 = {value: null, onChangeText: null, onSubmitEditing: null, placeholder: "Run JS in page", placeholderTextColor: null, autoCapitalize: "none", autoCorrect: false, style: null};
              r6.value = r18;
              r6.onChangeText = r23;
              r6.onSubmitEditing = r20;
              r23 = r1.placeholder;
              r6.placeholderTextColor = r23;
              r6.style = r14;
              r6 = Reflect.apply(r22, r10, [r7, r6]);
              r22 = r1.placeholder;
              r7 = 36;
              r3[r7] = r22;
              r7 = 37;
              r3[r7] = r18;
              r7 = 38;
              r3[r7] = r20;
              r7 = 39;
              r3[r7] = r14;
              r7 = 40;
              r3[r7] = r6;
              r19 = r6;
            case 2111:
              handler = -1;
              r6 = r3[41];
              if (!(r6 === r18)) { block = 2125; continue; }
              r6 = r3[42];
              block = 2151; continue;
            case 2125:
              handler = -1;
              r7 = r18.trim;
              r7 = Reflect.apply(r7, r18, []);
              r14 = 41;
              r3[r14] = r18;
              r14 = 42;
              r3[r14] = r7;
              r6 = r7;
            case 2151:
              handler = -1;
              r6 = r6.length;
              r14 = r6 === r15;
              r6 = r3[43];
              if (!(r6 === r20)) { block = 2182; continue; }
              r6 = r3[44];
              if (!(r6 === r14)) { block = 2182; continue; }
              r18 = r3[45];
              block = 2262; continue;
            case 2182:
              handler = -1;
              r6 = r11[6];
              r22 = r6.jsx;
              r7 = r11[0];
              r6 = r11[1];
              r6 = r6[12];
              r6 = Reflect.apply(r7, r10, [r6]);
              r7 = r6.PanelButton;
              r6 = {label: "Run", onPress: null, disabled: null, tone: "primary"};
              r6.onPress = r20;
              r6.disabled = r14;
              r6 = Reflect.apply(r22, r10, [r7, r6]);
              r7 = 43;
              r3[r7] = r20;
              r7 = 44;
              r3[r7] = r14;
              r7 = 45;
              r3[r7] = r6;
              r18 = r6;
            case 2262:
              handler = -1;
              r6 = r3[46];
              if (!(r6 === r19)) { block = 2284; continue; }
              r6 = r3[47];
              if (!(r6 === r18)) { block = 2284; continue; }
              r7 = r3[48];
              block = 2358; continue;
            case 2284:
              handler = -1;
              r6 = r11[6];
              r20 = r6.jsxs;
              r6 = r11[3];
              r14 = r6.View;
              r6 = {style: null, children: null};
              r6.style = r21;
              r21 = [];
              r21[0] = r19;
              r21[1] = r18;
              r6.children = r21;
              r6 = Reflect.apply(r20, r10, [r14, r6]);
              r14 = 46;
              r3[r14] = r19;
              r14 = 47;
              r3[r14] = r18;
              r14 = 48;
              r3[r14] = r6;
              r7 = r6;
            case 2358:
              handler = -1;
              r14 = r3[49];
              r6 = r1.error;
              if (!(r14 === r6)) { block = 2401; continue; }
              r14 = r3[50];
              r6 = r1.textSecondary;
              if (!(r14 === r6)) { block = 2401; continue; }
              r6 = r3[51];
              if (!(r6 === r17)) { block = 2401; continue; }
              r6 = r3[52];
              block = 2613; continue;
            case 2401:
              handler = -1;
              r12 = null;
              if (r17 === r12) { block = 2572; continue; }
              r14 = r11[6];
              r19 = r14.jsx;
              r14 = r11[4];
              r18 = r14.default;
              r20 = r11[0];
              r14 = r11[1];
              r14 = r14[12];
              r14 = Reflect.apply(r20, r10, [r14]);
              r14 = r14.panelStyles;
              r14 = r14.kvValue;
              r20 = [];
              r20[0] = r14;
              r14 = r17.ok;
              if (r14) { block = 2480; continue; }
              r22 = r1.error;
              block = 2485; continue;
            case 2480:
              handler = -1;
              r22 = r1.textSecondary;
            case 2485:
              handler = -1;
              r14 = {numberOfLines: 6, style: null, children: null};
              r21 = {color: null, paddingHorizontal: 12, paddingBottom: 6};
              r21.color = r22;
              r20[1] = r21;
              r14.style = r20;
              r20 = r17.ok;
              r23 = "×";
              if (!r20) { block = 2535; continue; }
              r23 = "=";
            case 2535:
              handler = -1;
              r22 = r17.value;
              r20 = H.globalValue("HermesInternal");
              r21 = r20.concat;
              r20 = " ";
              r20 = Reflect.apply(r21, r24, [r23, r20, r22]);
              r14.children = r20;
              r12 = Reflect.apply(r19, r10, [r18, r14]);
            case 2572:
              handler = -1;
              r18 = r1.error;
              r14 = 49;
              r3[r14] = r18;
              r18 = r1.textSecondary;
              r14 = 50;
              r3[r14] = r18;
              r14 = 51;
              r3[r14] = r17;
              r14 = 52;
              r3[r14] = r12;
              r6 = r12;
            case 2613:
              handler = -1;
              r12 = r3[53];
              r14 = H.globalValue("Symbol");
              r2 = r14.for;
              r2 = Reflect.apply(r2, r14, [r16]);
              if (r12 === r2) { block = 2643; continue; }
              r12 = r3[53];
              block = 2658; continue;
            case 2643:
              handler = -1;
              r2 = make26594(r0);
              r14 = 53;
              r3[r14] = r2;
              r12 = r2;
            case 2658:
              handler = -1;
              r14 = r3[54];
              r2 = r1.error;
              if (!(r14 === r2)) { block = 2722; continue; }
              r14 = r3[55];
              r2 = r1.text;
              if (!(r14 === r2)) { block = 2722; continue; }
              r14 = r3[56];
              r2 = r1.textMuted;
              if (!(r14 === r2)) { block = 2722; continue; }
              r2 = r3[57];
              if (!(r2 === r9)) { block = 2722; continue; }
              r2 = r3[58];
              if (!(r2 === r5)) { block = 2722; continue; }
              r2 = r3[59];
              block = 2856; continue;
            case 2722:
              handler = -1;
              r14 = r5.length;
              if (r14 === r15) { block = 2748; continue; }
              r14 = r5.map;
              r0 = make26595(r0);
              r0 = Reflect.apply(r14, r5, [r0]);
              block = 2796; continue;
            case 2748:
              handler = -1;
              r14 = r11[6];
              r16 = r14.jsx;
              r15 = r11[0];
              r14 = r11[1];
              r14 = r14[12];
              r14 = Reflect.apply(r15, r10, [r14]);
              r15 = r14.PanelEmpty;
              r14 = {text: "No logs yet"};
              r0 = Reflect.apply(r16, r10, [r15, r14]);
            case 2796:
              handler = -1;
              r15 = r1.error;
              r14 = 54;
              r3[r14] = r15;
              r15 = r1.text;
              r14 = 55;
              r3[r14] = r15;
              r14 = r1.textMuted;
              r1 = 56;
              r3[r1] = r14;
              r1 = 57;
              r3[r1] = r9;
              r1 = 58;
              r3[r1] = r5;
              r1 = 59;
              r3[r1] = r0;
              r2 = r0;
            case 2856:
              handler = -1;
              r0 = r3[60];
              if (!(r0 === r2)) { block = 2870; continue; }
              r5 = r3[61];
              block = 2992; continue;
            case 2870:
              handler = -1;
              r0 = r11[6];
              r9 = r0.jsx;
              r0 = r11[3];
              r1 = r0.ScrollView;
              r0 = {ref: null, style: null, contentContainerStyle: null, onContentSizeChange: null, children: null};
              r0.ref = r13;
              r14 = r11[0];
              r13 = r11[1];
              r15 = r13[12];
              r15 = Reflect.apply(r14, r10, [r15]);
              r15 = r15.panelStyles;
              r15 = r15.list;
              r0.style = r15;
              r13 = r13[12];
              r13 = Reflect.apply(r14, r10, [r13]);
              r13 = r13.panelStyles;
              r13 = r13.listContent;
              r0.contentContainerStyle = r13;
              r0.onContentSizeChange = r12;
              r0.children = r2;
              r0 = Reflect.apply(r9, r10, [r1, r0]);
              r1 = 60;
              r3[r1] = r2;
              r1 = 61;
              r3[r1] = r0;
              r5 = r0;
            case 2992:
              handler = -1;
              r0 = r3[62];
              if (!(r0 === r4)) { block = 3006; continue; }
              r2 = r3[63];
              block = 3032; continue;
            case 3006:
              handler = -1;
              r0 = "browser.devtools.console.hint";
              r0 = Reflect.apply(r4, r10, [r0]);
              r1 = 62;
              r3[r1] = r4;
              r1 = 63;
              r3[r1] = r0;
              r2 = r0;
            case 3032:
              handler = -1;
              r0 = r3[64];
              if (!(r0 === r2)) { block = 3046; continue; }
              r4 = r3[65];
              block = 3111; continue;
            case 3046:
              handler = -1;
              r0 = r11[6];
              r9 = r0.jsx;
              r1 = r11[0];
              r0 = r11[1];
              r0 = r0[12];
              r0 = Reflect.apply(r1, r10, [r0]);
              r1 = r0.PanelHint;
              r0 = {text: null};
              r0.text = r2;
              r0 = Reflect.apply(r9, r10, [r1, r0]);
              r1 = 64;
              r3[r1] = r2;
              r1 = 65;
              r3[r1] = r0;
              r4 = r0;
            case 3111:
              handler = -1;
              r0 = r3[66];
              if (!(r0 === r8)) { block = 3160; continue; }
              r0 = r3[67];
              if (!(r0 === r7)) { block = 3160; continue; }
              r0 = r3[68];
              if (!(r0 === r6)) { block = 3160; continue; }
              r0 = r3[69];
              if (!(r0 === r5)) { block = 3160; continue; }
              r0 = r3[70];
              if (!(r0 === r4)) { block = 3160; continue; }
              r0 = r3[71];
              block = 3295; continue;
            case 3160:
              handler = -1;
              r1 = r11[6];
              r9 = r1.jsxs;
              r1 = r11[3];
              r2 = r1.View;
              r1 = {style: null, children: null};
              r12 = r11[0];
              r11 = r11[1];
              r11 = r11[12];
              r11 = Reflect.apply(r12, r10, [r11]);
              r11 = r11.panelStyles;
              r11 = r11.body;
              r1.style = r11;
              r11 = [];
              r11[0] = r8;
              r11[1] = r7;
              r11[2] = r6;
              r11[3] = r5;
              r11[4] = r4;
              r1.children = r11;
              r1 = Reflect.apply(r9, r10, [r2, r1]);
              r2 = 66;
              r3[r2] = r8;
              r2 = 67;
              r3[r2] = r7;
              r2 = 68;
              r3[r2] = r6;
              r2 = 69;
              r3[r2] = r5;
              r2 = 70;
              r3[r2] = r4;
              r2 = 71;
              r3[r2] = r1;
              r0 = r1;
            case 3295:
              handler = -1;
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

  // F16124 · _temp3
  function make16124(env) {
    return H.capture(function _temp3() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[11];
      const value4 = value(value3);
      const get_sendDevToolsCommand = value4.sendDevToolsCommand;
      const value5 = value2[11];
      const value6 = value(value5);
      const get_devtoolsClearLogsScript = value6.devtoolsClearLogsScript;
      const value7 = get_devtoolsClearLogsScript();
      get_sendDevToolsCommand(value7);
      const value8 = value2[10];
      const value9 = value(value8);
      const get_clearDevToolsData = value9.clearDevToolsData;
      get_clearDevToolsData("logs");
      return void 0;
    }, env);
  }

  // F16125 · _temp2
  function make16125(env) {
    return H.capture(function _temp2(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[12];
      const value4 = value(value3);
      const get_formatTime = value4.formatTime;
      const get_time = arg1.time;
      const value5 = get_formatTime(get_time);
      const get_level = arg1.level;
      const get_text = arg1.text;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "[", [value5, "] ", get_level, ": ", get_text]);
    }, env);
  }

  // F16126 · _temp
  function make16126(env) {
    return H.capture(function _temp(arg1, arg2) {
      const get_time = arg1.time;
      const get_time2 = arg2.time;
      return get_time - get_time2;
    }, env);
  }

  // F26589
  function make26589(env) {
    return H.capture(function fn26589(arg1) {
      const get_level = arg1.level;
      const value = env[1];
      return get_level === value;
    }, env);
  }

  // F26590 · t1
  function make26590(env) {
    return H.capture(function t1(arg1) {
      var r0, r1, r2;
      r0 = env;
      r2 = arg1;
      r1 = "error";
      if (!(r2 === r1)) {
        r1 = "warn";
        if (!(r2 === r1)) {
          r1 = "info";
          if (!(r2 === r1)) {
            r1 = "debug";
            if (!(r2 === r1)) {
              r1 = r0[0];
              r1 = r1.text;
              return r1;
            }
            r1 = r0[0];
            r1 = r1.textMuted;
            return r1;
          }
          r1 = r0[0];
          r1 = r1.primary;
          return r1;
        }
        r1 = r0[0];
        r1 = r1.warn;
        return r1;
      }
      r0 = r0[0];
      r0 = r0.error;
      return r0;
    }, env);
  }

  // F26591 · t2
  function make26591(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[6];
      r3 = r4.map;
      r1 = env.p;
      r2 = r1[9];
      r4 = Reflect.apply(r3, r4, [r2]);
      r3 = r4.join;
      r2 = "\n";
      r3 = Reflect.apply(r3, r4, [r2]);
      if (r3) {
        r1 = r1[3];
        r2 = r1.Clipboard;
        r1 = r2.setString;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26592 · t3
  function make26592(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = r1[3];
      r2 = r3.trim;
      r4 = Reflect.apply(r2, r3, []);
      r0 = void 0;
      if (!(r4)) {
        return r0;
      }
      r2 = env.p;
      r5 = r2[0];
      r2 = r2[1];
      r3 = r2[11];
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r3.sendDevToolsCommand;
      r2 = r2[11];
      r2 = Reflect.apply(r5, r0, [r2]);
      r2 = r2.devtoolsEvaluateScript;
      r2 = Reflect.apply(r2, r0, [r4]);
      r2 = Reflect.apply(r3, r0, [r2]);
      if (!(r2)) {
        return r0;
      }
      r2 = r1[4];
      r1 = "";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F26593
  function make26593(env) {
    return H.capture(function fn26593(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r8 = env;
      r7 = H.scope(env);
      r3 = arg1;
      r7[0] = r3;
      r4 = env.p;
      r5 = r4[6];
      r6 = r5.jsx;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[12];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.PanelChip;
      r13 = r3.label;
      r9 = r8[7];
      r4 = r3.key;
      r12 = r9[r4];
      r2 = null;
      if (!(!(r12 == r2))) {
        r12 = 0;
      }
      r4 = {label: null, active: null, onPress: null};
      r9 = globalThis;
      r9 = H.globalValue("HermesInternal");
      r11 = r9.concat;
      r10 = " ";
      r9 = "";
      r9 = Reflect.apply(r11, r9, [r13, r10, r12]);
      r4.label = r9;
      r9 = r8[1];
      r8 = r3.key;
      r2 = r9 === r8;
      r4.active = r2;
      r7 = make33817(r7);
      r4.onPress = r7;
      r3 = r3.key;
      r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F26594 · t19
  function make26594(env) {
    return H.capture(function t19() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[5];
      r4 = r1.current;
      r0 = null;
      r0 = r4 == r0;
      r1 = void 0;
      if (!(r0)) {
        r3 = r4.scrollToEnd;
        r2 = {animated: false};
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F26595
  function make26595(env) {
    return H.capture(function fn26595(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r16 = env;
      r1 = arg1;
      r5 = env.p;
      r8 = r5[6];
      r4 = r8.jsxs;
      r2 = r5[3];
      r3 = r2.View;
      r2 = {style: null, children: null};
      r10 = r5[0];
      r9 = r5[1];
      r6 = r9[12];
      r0 = void 0;
      r6 = Reflect.apply(r10, r0, [r6]);
      r6 = r6.panelStyles;
      r6 = r6.logLine;
      r2.style = r6;
      r12 = r8.jsx;
      r7 = r5[4];
      r11 = r7.default;
      r5 = {style: null, children: null};
      r6 = r9[12];
      r6 = Reflect.apply(r10, r0, [r6]);
      r6 = r6.panelStyles;
      r6 = r6.logTime;
      r13 = [];
      r13[0] = r6;
      r14 = {color: null};
      r6 = r16[0];
      r15 = r6.textMuted;
      r14.color = r15;
      r13[1] = r14;
      r5.style = r13;
      r13 = r9[12];
      r13 = Reflect.apply(r10, r0, [r13]);
      r14 = r13.formatTime;
      r13 = r1.time;
      r13 = Reflect.apply(r14, r0, [r13]);
      r5.children = r13;
      r11 = Reflect.apply(r12, r0, [r11, r5]);
      r5 = [];
      r5[0] = r11;
      r13 = r8.jsx;
      r12 = r7.default;
      r11 = {style: null, children: null};
      r14 = r9[12];
      r14 = Reflect.apply(r10, r0, [r14]);
      r14 = r14.panelStyles;
      r15 = r14.logLevel;
      r14 = [];
      r14[0] = r15;
      r15 = {color: null};
      r17 = r16[8];
      r16 = r1.level;
      r16 = Reflect.apply(r17, r0, [r16]);
      r15.color = r16;
      r14[1] = r15;
      r11.style = r14;
      r14 = r1.level;
      r11.children = r14;
      r11 = Reflect.apply(r13, r0, [r12, r11]);
      r5[1] = r11;
      r8 = r8.jsx;
      r7 = r7.default;
      r9 = r9[12];
      r9 = Reflect.apply(r10, r0, [r9]);
      r9 = r9.panelStyles;
      r10 = r9.logText;
      r9 = [];
      r9[0] = r10;
      r10 = r1.error;
      if (!(r10)) {
        r11 = r6.text;
      } else {
        r11 = r6.error;
      }
      r6 = {style: null, children: null};
      r10 = {color: null};
      r10.color = r11;
      r9[1] = r10;
      r6.style = r9;
      r9 = r1.text;
      r6.children = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r5[2] = r6;
      r2.children = r5;
      r1 = r1.key;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F33817 · onPress
  function make33817(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      const get_key = value2.key;
      return value(get_key);
    }, env);
  }

  return make2296(void 0);
};
