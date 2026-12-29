// Metro 2099 · LocalAgentHistorySection
module.exports = function(H) {
  // F2100
  function make2100(env) {
    return H.capture(function module2099(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make14686(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[2];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[7];
      const imported10 = metroRequire(value15);
      scope[7] = imported10;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {separator: null, row: null, rowTitle: null, copy: null, hint: null};
      const value17 = {height: null};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value17.height = get_hairlineWidth;
      value16.separator = value17;
      const value18 = {flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 14};
      value16.row = value18;
      const value19 = {fontSize: 15, lineHeight: 21};
      value16.rowTitle = value19;
      const value20 = {flex: 1, minWidth: 0};
      value16.copy = value20;
      const value21 = {fontSize: 12, lineHeight: 18, marginTop: 8};
      value16.hint = value21;
      const value22 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[8] = value22;
      return void 0;
    }, env);
  }

  // F14686 · LocalAgentHistorySection
  function make14686(env) {
    return H.capture(function LocalAgentHistorySection() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, step;
      r9 = env;
      r12 = H.scope(env);
      r23 = r9[0];
      r21 = r9[1];
      r5 = r21[8];
      r0 = void 0;
      r5 = Reflect.apply(r23, r0, [r5]);
      r5 = r5.useT;
      r18 = Reflect.apply(r5, r0, []);
      r12[0] = r18;
      r5 = r21[9];
      r5 = Reflect.apply(r23, r0, [r5]);
      r5 = r5.useTheme;
      r5 = Reflect.apply(r5, r0, []);
      r20 = r5.colors;
      r5 = r21[10];
      r5 = Reflect.apply(r23, r0, [r5]);
      r5 = r5.useBrand;
      r5 = Reflect.apply(r5, r0, []);
      r6 = r21[11];
      r6 = Reflect.apply(r23, r0, [r6]);
      r6 = r6.useLocalAgentConfig;
      r13 = Reflect.apply(r6, r0, []);
      r12[1] = r13;
      r6 = r21[12];
      r6 = Reflect.apply(r23, r0, [r6]);
      r6 = r6.useDialog;
      r6 = Reflect.apply(r6, r0, []);
      r7 = r6.confirm;
      r12[2] = r7;
      r6 = r6.notice;
      r12[3] = r6;
      r6 = r9[3];
      r7 = r6.useState;
      r3 = null;
      r8 = Reflect.apply(r7, r0, [r3]);
      r10 = r8;
      r7 = H.begin(r10);
      r8 = r10;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r11 = r7;
      r1 = r11 === r0;
      r32 = void 0;
      if (!(r1)) {
        r32 = r8;
      }
      r12[4] = r32;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r10 = step.value; } else { r7 = r10 = void 0; };
        r11 = r7;
        r4 = r11 === r0;
        r8 = void 0;
        r1 = r4;
        if (!(r4)) {
          r8 = r10;
          r1 = r4;
        }
      }
      r12[5] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r7 = r6.useRef;
      r1 = false;
      r7 = Reflect.apply(r7, r0, [r1]);
      r12[6] = r7;
      r7 = r6.useRef;
      r1 = true;
      r7 = Reflect.apply(r7, r0, [r1]);
      r12[7] = r7;
      r8 = r6.useEffect;
      r7 = [];
      r6 = make25433(r12);
      r6 = Reflect.apply(r8, r0, [r6, r7]);
      r14 = r5.name;
      if (!(r14)) {
        r5 = r21[13];
        r5 = Reflect.apply(r23, r0, [r5]);
        r14 = r5.DEFAULT_BRAND_NAME;
      }
      r5 = r21[14];
      r5 = Reflect.apply(r23, r0, [r5]);
      r5 = r5.canShareFileToOtherApp;
      r19 = Reflect.apply(r5, r0, []);
      r5 = r21[15];
      r5 = Reflect.apply(r23, r0, [r5]);
      r5 = r5.canPickLocalFiles;
      r22 = Reflect.apply(r5, r0, []);
      r1 = r32 !== r3;
      r2 = r1;
      if (!(r2)) {
        r5 = r13.identities;
        r5 = r5.length;
        r2 = !r5;
      }
      r5 = make25434(r12);
      r12[8] = r5;
      r5 = H.scope(r12);
      r5[0] = r0;
      r6 = r9[2];
      r8 = r6.default;
      r7 = make33161(r5);
      r7 = Reflect.apply(r8, r0, [r7]);
      r5[0] = r7;
      r5 = make33162(r5);
      r12[9] = r5;
      r5 = H.scope(r12);
      r5[0] = r0;
      r7 = r6.default;
      r6 = make33163(r5);
      r6 = Reflect.apply(r7, r0, [r6]);
      r5[0] = r6;
      r5 = make33164(r5);
      r12[10] = r5;
      r10 = r9[7];
      r7 = r10.jsxs;
      r6 = r10.Fragment;
      r15 = r10.jsx;
      r11 = r9[5];
      r8 = r11.default;
      r5 = {style: null, children: null};
      r16 = r21[17];
      r16 = Reflect.apply(r23, r0, [r16]);
      r16 = r16.localAgentStyles;
      r17 = r16.groupTitle;
      r16 = [];
      r16[0] = r17;
      r17 = {color: null};
      r24 = r20.textMuted;
      r17.color = r24;
      r16[1] = r17;
      r5.style = r16;
      r16 = "localAgentBackup.title";
      r16 = Reflect.apply(r18, r0, [r16]);
      r5.children = r16;
      r5 = Reflect.apply(r15, r0, [r8, r5]);
      r8 = [];
      r8[0] = r5;
      r17 = r10.jsxs;
      r5 = r9[4];
      r16 = r5.View;
      r15 = {style: null, children: null};
      r21 = r21[17];
      r21 = Reflect.apply(r23, r0, [r21]);
      r21 = r21.localAgentStyles;
      r23 = r21.card;
      r21 = [];
      r21[0] = r23;
      r23 = {backgroundColor: null};
      r24 = r20.cardBg;
      r23.backgroundColor = r24;
      r21[1] = r23;
      r15.style = r21;
      r21 = null;
      if (r19) {
        r24 = r10.jsxs;
        r23 = r5.Pressable;
        r19 = {style: null, onPress: null, disabled: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, children: null};
        r25 = make25435(r9);
        r19.style = r25;
        r25 = make25436(r12);
        r19.onPress = r25;
        r19.disabled = r2;
        r28 = "localAgentBackup.export";
        r25 = Reflect.apply(r18, r0, [r28]);
        r19.accessibilityLabel = r25;
        r25 = {disabled: null, busy: null};
        r25.disabled = r2;
        r26 = "export";
        r4 = r32 === r26;
        r25.busy = r4;
        r19.accessibilityState = r25;
        r27 = r10.jsx;
        r26 = r11.default;
        r25 = r9[8];
        r30 = r25.rowTitle;
        r29 = [];
        r29[0] = r30;
        r25 = r25.copy;
        r29[1] = r25;
        if (!(r2)) {
          r31 = r20.text;
        } else {
          r31 = r20.textMuted;
        }
        r25 = {style: null, children: null};
        r30 = {color: null};
        r30.color = r31;
        r29[2] = r30;
        r25.style = r29;
        r28 = Reflect.apply(r18, r0, [r28]);
        r25.children = r28;
        r26 = Reflect.apply(r27, r0, [r26, r25]);
        r25 = [];
        r25[0] = r26;
        r26 = null;
        if (r4) {
          r29 = r10.jsx;
          r28 = r5.ActivityIndicator;
          r27 = {size: "small", color: null};
          r30 = r20.primary;
          r27.color = r30;
          r26 = Reflect.apply(r29, r0, [r28, r27]);
        }
        r25[1] = r26;
        r19.children = r25;
        r21 = Reflect.apply(r24, r0, [r23, r19]);
      }
      r19 = [];
      r19[0] = r21;
      r21 = null;
      if (r22) {
        r23 = r10.jsxs;
        r22 = r10.Fragment;
        r26 = r10.jsx;
        r25 = r5.View;
        r24 = {style: null};
        r28 = r9[8];
        r29 = r28.separator;
        r27 = [];
        r27[0] = r29;
        r29 = {backgroundColor: null};
        r30 = r20.border;
        r29.backgroundColor = r30;
        r27[1] = r29;
        r24.style = r27;
        r25 = Reflect.apply(r26, r0, [r25, r24]);
        r24 = [];
        r24[0] = r25;
        r27 = r10.jsxs;
        r26 = r5.Pressable;
        r25 = {style: null, onPress: null, disabled: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, children: null};
        r29 = make25437(r9);
        r25.style = r29;
        r29 = make25438(r12);
        r25.onPress = r29;
        r25.disabled = r1;
        r31 = "localAgentBackup.import";
        r29 = Reflect.apply(r18, r0, [r31]);
        r25.accessibilityLabel = r29;
        r29 = {disabled: null, busy: null};
        r29.disabled = r1;
        r30 = "import";
        r4 = r32 === r30;
        r29.busy = r4;
        r25.accessibilityState = r29;
        r30 = r10.jsx;
        r29 = r11.default;
        r33 = r28.rowTitle;
        r32 = [];
        r32[0] = r33;
        r28 = r28.copy;
        r32[1] = r28;
        if (!(r1)) {
          r34 = r20.text;
        } else {
          r34 = r20.textMuted;
        }
        r28 = {style: null, children: null};
        r33 = {color: null};
        r33.color = r34;
        r32[2] = r33;
        r28.style = r32;
        r31 = Reflect.apply(r18, r0, [r31]);
        r28.children = r31;
        r29 = Reflect.apply(r30, r0, [r29, r28]);
        r28 = [];
        r28[0] = r29;
        r29 = null;
        if (r4) {
          r31 = r10.jsx;
          r30 = r5.ActivityIndicator;
          r5 = {size: "small", color: null};
          r32 = r20.primary;
          r5.color = r32;
          r29 = Reflect.apply(r31, r0, [r30, r5]);
        }
        r5 = {children: null};
        r28[1] = r29;
        r25.children = r28;
        r25 = Reflect.apply(r27, r0, [r26, r25]);
        r24[1] = r25;
        r5.children = r24;
        r21 = Reflect.apply(r23, r0, [r22, r5]);
      }
      r5 = {children: null};
      r19[1] = r21;
      r15.children = r19;
      r15 = Reflect.apply(r17, r0, [r16, r15]);
      r8[1] = r15;
      r16 = r10.jsx;
      r15 = r11.default;
      r11 = {style: null, children: null};
      r17 = r9[8];
      r19 = r17.hint;
      r17 = [];
      r17[0] = r19;
      r19 = {color: null};
      r20 = r20.textMuted;
      r19.color = r20;
      r17[1] = r19;
      r11.style = r17;
      r17 = "localAgentBackup.contents";
      r17 = Reflect.apply(r18, r0, [r17]);
      r11.children = r17;
      r11 = Reflect.apply(r16, r0, [r15, r11]);
      r8[2] = r11;
      r11 = r10.jsx;
      r9 = r9[6];
      r10 = r9.default;
      r9 = {name: null, revision: null, disabled: null, onBusy: null};
      r9.name = r14;
      r13 = r13.identities;
      r9.revision = r13;
      r9.disabled = r1;
      r12 = make25439(r12);
      r9.onBusy = r12;
      r9 = Reflect.apply(r11, r0, [r10, r9]);
      r8[3] = r9;
      r5.children = r8;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      return r5;
    }, env);
  }

  // F25433
  function make25433(env) {
    return H.capture(function fn25433() {
      const value = env[7];
      value.current = true;
      return make33160(env);
    }, env);
  }

  // F25434 · finish
  function make25434(env) {
    return H.capture(function finish() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[6];
      r0 = false;
      r3.current = r0;
      r3 = r2[7];
      r3 = r3.current;
      if (r3) {
        r2 = r2[5];
        r1 = null;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25435 · style
  function make25435(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[8];
      r4 = r1.row;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F25436 · onPress
  function make25436(env) {
    return H.capture(function onPress() {
      const value = env[9];
      value();
      return void 0;
    }, env);
  }

  // F25437 · style
  function make25437(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[8];
      r4 = r1.row;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[17];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F25438 · onPress
  function make25438(env) {
    return H.capture(function onPress() {
      const value = env[10];
      value();
      return void 0;
    }, env);
  }

  // F25439 · onBusy
  function make25439(env) {
    return H.capture(function onBusy(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[5];
      r3 = arg1;
      r1 = null;
      if (r3) {
        r1 = "clear";
      }
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F33160
  function make33160(env) {
    return H.capture(function fn33160() {
      const value = env[7];
      value.current = false;
      return void 0;
    }, env);
  }

  // F33161
  function make33161(env) {
    return H.capture(function fn33161() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37108(scope));
    }, env);
  }

  // F33162 · runExport
  function make33162(env) {
    return H.capture(function runExport() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F33163
  function make33163(env) {
    return H.capture(function fn33163() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37109(scope));
    }, env);
  }

  // F33164 · runImport
  function make33164(env) {
    return H.capture(function runImport() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F37108 · ?anon_0_
  function make37108(env) {
    return H.capture(function fn37108() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1189; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r21 = r2;
              r7 = 3;
              r5 = 1;
              r20 = 0;
              r19 = true;
              r18 = "export";
              r17 = void 0;
              r16 = env.p;
              r15 = r16.p;
              r14 = "localAgentBackup.title";
              r13 = "localAgentBackup.exportFailed";
              r12 = 6;
              r11 = "localAgentBackup.export";
              r10 = "localAgentBackup.exportMissing";
              r9 = 4;
              r8 = 5;
              if (r21 === r7) { block = 1155; continue; }
            case 84:
              handler = 1107;
              r2 = r4;
              r1[5] = r4;
              r21 = r1[4];
              if (r20 === r21) { block = 910; continue; }
              if (r5 === r21) { block = 881; continue; }
              if (r4 === r21) { block = 742; continue; }
              if (r7 === r21) { block = 391; continue; }
              if (r9 === r21) { block = 258; continue; }
              if (r8 === r21) { block = 193; continue; }
              if (r3 === r5) { block = 184; continue; }
              if (!(r3 === r4)) { block = 766; continue; }
              r1[3] = r20;
              r21 = r1[1];
              r21 = r21.p;
              r21 = r21[8];
              r21 = Reflect.apply(r21, r17, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 184:
              handler = 1107;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 193:
              handler = 1107;
              if (r3 === r5) { block = 249; continue; }
              if (r3 === r4) { block = 210; continue; }
              r1[3] = r5;
              block = 766; continue;
            case 210:
              handler = 1107;
              r1[3] = r20;
              r21 = r1[1];
              r21 = r21.p;
              r21 = r21[8];
              r21 = Reflect.apply(r21, r17, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 249:
              handler = 1107;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 258:
              handler = 1107;
              if (r3 === r5) { block = 382; continue; }
              if (r3 === r4) { block = 343; continue; }
              r21 = r1[0];
              r21[1] = r0;
              r21 = r21[1];
              if (!r21) { block = 304; continue; }
              r21 = r1[1];
              r21 = r21.p;
              r21 = r21[7];
              r21 = r21.current;
              if (r21) { block = 495; continue; }
            case 304:
              handler = 1107;
              r1[3] = r20;
              r21 = r1[1];
              r21 = r21.p;
              r21 = r21[8];
              r21 = Reflect.apply(r21, r17, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 343:
              handler = 1107;
              r1[3] = r20;
              r21 = r1[1];
              r21 = r21.p;
              r21 = r21[8];
              r21 = Reflect.apply(r21, r17, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 382:
              handler = 1107;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 391:
              handler = 1107;
              if (r3 === r5) { block = 733; continue; }
              if (r3 === r4) { block = 694; continue; }
              r22 = r1[0];
              r21 = r1[1];
              r22[0] = r0;
              r21 = r21.p;
              r21 = r21[7];
              r21 = r21.current;
              if (r21) { block = 472; continue; }
              r1[3] = r20;
              r21 = r1[1];
              r21 = r21.p;
              r21 = r21[8];
              r21 = Reflect.apply(r21, r17, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 472:
              handler = 1107;
              r21 = r1[0];
              r21 = r21[0];
              r21 = r21.summary;
              r21 = r21.missingFiles;
              if (r21 > r20) { block = 571; continue; }
            case 495:
              handler = 1107;
              r21 = r1[0];
              r22 = r1[1];
              r22 = r22.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[14];
              r22 = Reflect.apply(r23, r17, [r22]);
              r22 = r22.shareFileToOtherApp;
              r21 = r21[0];
              r21 = r21.path;
              r22 = Reflect.apply(r22, r17, [r21]);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 571:
              handler = 1107;
              r26 = r1[0];
              r21 = r1[1];
              r23 = r21.p;
              r22 = r23[2];
              r21 = {title: null, message: null, confirmText: null};
              r24 = r23[0];
              r24 = Reflect.apply(r24, r17, [r11]);
              r21.title = r24;
              r25 = r23[0];
              r24 = {count: null};
              r26 = r26[0];
              r26 = r26.summary;
              r26 = r26.missingFiles;
              r24.count = r26;
              r24 = Reflect.apply(r25, r17, [r10, r24]);
              r21.message = r24;
              r23 = r23[0];
              r23 = Reflect.apply(r23, r17, [r11]);
              r21.confirmText = r23;
              r22 = Reflect.apply(r22, r17, [r21]);
              r1[4] = r9;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 694:
              handler = 1107;
              r1[3] = r20;
              r21 = r1[1];
              r21 = r21.p;
              r21 = r21[8];
              r21 = Reflect.apply(r21, r17, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 733:
              handler = 1107;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 742:
              handler = 1107;
              r21 = r1[1];
              r1[3] = r5;
              r21 = r21.p;
              r21 = r21[7];
              r21 = r21.current;
              if (r21) { block = 805; continue; }
            case 766:
              handler = 1107;
              r1[3] = r20;
              r21 = r1[1];
              r21 = r21.p;
              r21 = r21[8];
              r21 = Reflect.apply(r21, r17, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 805:
              handler = 1107;
              r21 = r1[1];
              r23 = r21.p;
              r22 = r23[3];
              r21 = {title: null, message: null};
              r24 = r23[0];
              r24 = Reflect.apply(r24, r17, [r14]);
              r21.title = r24;
              r23 = r23[0];
              r23 = Reflect.apply(r23, r17, [r13]);
              r21.message = r23;
              r22 = Reflect.apply(r22, r17, [r21]);
              r1[4] = r12;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 881:
              handler = 1107;
              r22 = r1[1];
              r21 = r1[2];
              r6 = r21;
              r1[3] = r20;
              r22 = r22.p;
              r22 = r22[8];
              r22 = Reflect.apply(r22, r17, []);
              throw r21;
            case 910:
              handler = 1107;
              if (r3 === r5) { block = 1098; continue; }
              if (r3 === r4) { block = 1079; continue; }
              r1[1] = r16;
              r21 = H.scope(null);
              r1[0] = r21;
              r21[0] = r17;
              r21[1] = r17;
              r21 = r15[6];
              r22 = r21.current;
              if (r22) { block = 1060; continue; }
              r22 = r15[4];
              if (r22) { block = 1060; continue; }
              r22 = r15[1];
              r22 = r22.identities;
              r22 = r22.length;
              if (!r22) { block = 1060; continue; }
              r21.current = r19;
              r21 = r15[5];
              r21 = Reflect.apply(r21, r17, [r18]);
              r1[3] = r4;
              r21 = r16.p.p;
              r22 = r21[0];
              r21 = r21[1];
              r21 = r21[16];
              r21 = Reflect.apply(r22, r17, [r21]);
              r21 = r21.exportHistory;
              r22 = Reflect.apply(r21, r17, []);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1060:
              handler = 1107;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 1079:
              handler = 1107;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1098:
              handler = 1107;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1107:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[2] = r21;
              r21 = r1[3];
              if (r20 === r21) { block = 1146; continue; }
              if (r5 === r21) { block = 1137; continue; }
              r1[4] = r4;
              block = 84; continue;
            case 1137:
              handler = -1;
              r1[4] = r5;
              block = 84; continue;
            case 1146:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1155:
              handler = -1;
              if (r3 === r5) { block = 1187; continue; }
              if (r3 === r4) { block = 1175; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1175:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1187:
              handler = -1;
              throw r0;
            case 1189:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37109 · ?anon_0_
  function make37109(env) {
    return H.capture(function fn37109() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1452; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r26 = r2;
              r7 = 3;
              r5 = 1;
              r25 = 0;
              r24 = true;
              r23 = "import";
              r22 = void 0;
              r21 = env.p;
              r20 = r21.p;
              r19 = "localAgentBackup.title";
              r18 = "localAgentBackup.importFailed";
              r17 = 7;
              r16 = 4;
              r15 = globalThis;
              r14 = "file://";
              r13 = "localAgentBackup.imported";
              r12 = 5;
              r11 = "localAgentBackup.invalid";
              r10 = 6;
              r9 = "invalid";
              r8 = "imported";
              if (r26 === r7) { block = 1418; continue; }
            case 107:
              handler = 1370;
              r2 = r4;
              r1[5] = r4;
              r26 = r1[4];
              if (r25 === r26) { block = 1186; continue; }
              if (r5 === r26) { block = 1157; continue; }
              if (r4 === r26) { block = 1018; continue; }
              if (r7 === r26) { block = 722; continue; }
              if (r16 === r26) { block = 341; continue; }
              if (r12 === r26) { block = 282; continue; }
              if (r10 === r26) { block = 223; continue; }
              if (r3 === r5) { block = 214; continue; }
              if (!(r3 === r4)) { block = 1042; continue; }
              r1[3] = r25;
              r26 = r1[1];
              r26 = r26.p;
              r26 = r26[8];
              r26 = Reflect.apply(r26, r22, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 214:
              handler = 1370;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 223:
              handler = 1370;
              if (r3 === r5) { block = 273; continue; }
              if (!(r3 === r4)) { block = 456; continue; }
              r1[3] = r25;
              r26 = r1[1];
              r26 = r26.p;
              r26 = r26[8];
              r26 = Reflect.apply(r26, r22, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 273:
              handler = 1370;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 282:
              handler = 1370;
              if (r3 === r5) { block = 332; continue; }
              if (!(r3 === r4)) { block = 456; continue; }
              r1[3] = r25;
              r26 = r1[1];
              r26 = r26.p;
              r26 = r26[8];
              r26 = Reflect.apply(r26, r22, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 332:
              handler = 1370;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 341:
              handler = 1370;
              if (r3 === r5) { block = 713; continue; }
              if (r3 === r4) { block = 674; continue; }
              r27 = r1[0];
              r26 = r1[1];
              r27[2] = r0;
              r26 = r26.p;
              r26 = r26[7];
              r26 = r26.current;
              if (r26) { block = 422; continue; }
              r1[3] = r25;
              r26 = r1[1];
              r26 = r26.p;
              r26 = r26[8];
              r26 = Reflect.apply(r26, r22, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: void 0, done: true};
              return r26;
            case 422:
              handler = 1370;
              r26 = r1[0];
              r26 = r26[2];
              r26 = r26.status;
              if (r26 === r8) { block = 541; continue; }
              r26 = r1[0];
              r26 = r26[2];
              r26 = r26.status;
              if (r26 === r9) { block = 465; continue; }
            case 456:
              handler = 1370;
              r1[3] = r5;
              block = 1042; continue;
            case 465:
              handler = 1370;
              r26 = r1[1];
              r28 = r26.p;
              r27 = r28[3];
              r26 = {title: null, message: null};
              r29 = r28[0];
              r29 = Reflect.apply(r29, r22, [r19]);
              r26.title = r29;
              r28 = r28[0];
              r28 = Reflect.apply(r28, r22, [r11]);
              r26.message = r28;
              r27 = Reflect.apply(r27, r22, [r26]);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 541:
              handler = 1370;
              r30 = r1[0];
              r26 = r1[1];
              r28 = r26.p;
              r27 = r28[3];
              r26 = {title: null, message: null};
              r29 = r28[0];
              r29 = Reflect.apply(r29, r22, [r19]);
              r26.title = r29;
              r29 = r28[0];
              r28 = {chats: null, files: null, missing: null};
              r31 = r30[2];
              r31 = r31.chats;
              r28.chats = r31;
              r31 = r30[2];
              r31 = r31.files;
              r28.files = r31;
              r30 = r30[2];
              r30 = r30.missingFiles;
              r28.missing = r30;
              r28 = Reflect.apply(r29, r22, [r13, r28]);
              r26.message = r28;
              r27 = Reflect.apply(r27, r22, [r26]);
              r1[4] = r12;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 674:
              handler = 1370;
              r1[3] = r25;
              r26 = r1[1];
              r26 = r26.p;
              r26 = r26[8];
              r26 = Reflect.apply(r26, r22, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 713:
              handler = 1370;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 722:
              handler = 1370;
              if (r3 === r5) { block = 1009; continue; }
              if (r3 === r4) { block = 970; continue; }
              r26 = r1[0];
              r27 = r0[0];
              r26[0] = r27;
              r26 = r26[0];
              if (!r26) { block = 775; continue; }
              r26 = r1[1];
              r26 = r26.p;
              r26 = r26[7];
              r26 = r26.current;
              if (r26) { block = 814; continue; }
            case 775:
              handler = 1370;
              r1[3] = r25;
              r26 = r1[1];
              r26 = r26.p;
              r26 = r26[8];
              r26 = Reflect.apply(r26, r22, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: void 0, done: true};
              return r26;
            case 814:
              handler = 1370;
              r26 = r1[0];
              r26 = r26[0];
              r27 = r26.uri;
              r26 = r27.startsWith;
              r27 = Reflect.apply(r26, r27, [r14]);
              r26 = r1[0];
              if (r27) { block = 855; continue; }
              r27 = r26[0];
              r28 = r27.uri;
              block = 885; continue;
            case 855:
              handler = 1370;
              r27 = H.globalValue("decodeURIComponent");
              r26 = r26[0];
              r29 = r26.uri;
              r26 = r29.slice;
              r26 = Reflect.apply(r26, r29, [r17]);
              r28 = Reflect.apply(r27, r22, [r26]);
            case 885:
              handler = 1370;
              r26 = r1[0];
              r27 = r1[1];
              r26[1] = r28;
              r27 = r27.p.p;
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[16];
              r27 = Reflect.apply(r28, r22, [r27]);
              r28 = r27.importHistoryFromFile;
              r27 = r26[1];
              r26 = r26.p;
              r26 = make38465(r26);
              r27 = Reflect.apply(r28, r22, [r27, r26]);
              r1[4] = r16;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 970:
              handler = 1370;
              r1[3] = r25;
              r26 = r1[1];
              r26 = r26.p;
              r26 = r26[8];
              r26 = Reflect.apply(r26, r22, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 1009:
              handler = 1370;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1018:
              handler = 1370;
              r26 = r1[1];
              r1[3] = r5;
              r26 = r26.p;
              r26 = r26[7];
              r26 = r26.current;
              if (r26) { block = 1081; continue; }
            case 1042:
              handler = 1370;
              r1[3] = r25;
              r26 = r1[1];
              r26 = r26.p;
              r26 = r26[8];
              r26 = Reflect.apply(r26, r22, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: void 0, done: true};
              return r26;
            case 1081:
              handler = 1370;
              r26 = r1[1];
              r28 = r26.p;
              r27 = r28[3];
              r26 = {title: null, message: null};
              r29 = r28[0];
              r29 = Reflect.apply(r29, r22, [r19]);
              r26.title = r29;
              r28 = r28[0];
              r28 = Reflect.apply(r28, r22, [r18]);
              r26.message = r28;
              r27 = Reflect.apply(r27, r22, [r26]);
              r1[4] = r17;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 1157:
              handler = 1370;
              r27 = r1[1];
              r26 = r1[2];
              r6 = r26;
              r1[3] = r25;
              r27 = r27.p;
              r27 = r27[8];
              r27 = Reflect.apply(r27, r22, []);
              throw r26;
            case 1186:
              handler = 1370;
              if (r3 === r5) { block = 1361; continue; }
              if (r3 === r4) { block = 1342; continue; }
              r1[1] = r21;
              r26 = H.scope(r20);
              r1[0] = r26;
              r26[0] = r22;
              r26[1] = r22;
              r26[2] = r22;
              r26 = r20[6];
              r27 = r26.current;
              if (r27) { block = 1323; continue; }
              r27 = r20[4];
              if (r27) { block = 1323; continue; }
              r26.current = r24;
              r26 = r20[5];
              r26 = Reflect.apply(r26, r22, [r23]);
              r1[3] = r4;
              r26 = r21.p.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[15];
              r26 = Reflect.apply(r27, r22, [r26]);
              r26 = r26.pickLocalFiles;
              r27 = Reflect.apply(r26, r22, []);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r26 = {value: null, done: false};
              r26.value = r27;
              return r26;
            case 1323:
              handler = 1370;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: void 0, done: true};
              return r26;
            case 1342:
              handler = 1370;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r26 = {value: null, done: true};
              r26.value = r0;
              return r26;
            case 1361:
              handler = 1370;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1370:
              handler = -1;
              r26 = caught;
              r6 = r26;
              r1[2] = r26;
              r26 = r1[3];
              if (r25 === r26) { block = 1409; continue; }
              if (r5 === r26) { block = 1400; continue; }
              r1[4] = r4;
              block = 107; continue;
            case 1400:
              handler = -1;
              r1[4] = r5;
              block = 107; continue;
            case 1409:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1418:
              handler = -1;
              if (r3 === r5) { block = 1450; continue; }
              if (r3 === r4) { block = 1438; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1438:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1450:
              handler = -1;
              throw r0;
            case 1452:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r33 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r33);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38465
  function make38465(env) {
    return H.capture(function fn38465(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r1 = env;
      r2 = r1[7];
      r2 = r2.current;
      if (!(r2)) {
        r0 = false;
        return r0;
      }
      r2 = arg1;
      r4 = r1[0];
      r5 = {identities: null, chats: null, messages: null, files: null, size: null};
      r3 = r2.identities;
      r5.identities = r3;
      r3 = r2.chats;
      r5.chats = r3;
      r3 = r2.messages;
      r5.messages = r3;
      r3 = r2.files;
      r5.files = r3;
      r3 = env.p;
      r3 = r3[6];
      r6 = r3.backupSize;
      r3 = r2.attachmentBytes;
      r0 = void 0;
      r3 = Reflect.apply(r6, r0, [r3]);
      r5.size = r3;
      r3 = "localAgentBackup.importSummary";
      r10 = Reflect.apply(r4, r0, [r3, r5]);
      r5 = r2.legacy;
      r3 = "localAgentBackup.importNew";
      if (r5) {
        r3 = "localAgentBackup.importLegacy";
      }
      r9 = Reflect.apply(r4, r0, [r3]);
      r3 = r2.missingFiles;
      r8 = "";
      r7 = r8;
      if (r3) {
        r3 = {count: null};
        r2 = r2.missingFiles;
        r3.count = r2;
        r2 = "localAgentBackup.importMissing";
        r5 = Reflect.apply(r4, r0, [r2, r3]);
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r3 = r2.concat;
        r2 = "\n";
        r7 = Reflect.apply(r3, r2, [r5]);
      }
      r2 = r1[2];
      r1 = {title: null, message: null, confirmText: null};
      r3 = "localAgentBackup.import";
      r5 = Reflect.apply(r4, r0, [r3]);
      r1.title = r5;
      r5 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r6 = r5.concat;
      r13 = "\n";
      r15 = r8;
      r14 = r10;
      r12 = r9;
      r11 = r7;
      r5 = Reflect.apply(r6, r15, [r14, r13, r12, r11]);
      r1.message = r5;
      r3 = Reflect.apply(r4, r0, [r3]);
      r1.confirmText = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  return make2100(void 0);
};
