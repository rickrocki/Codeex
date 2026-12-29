// Metro 1871 · VoiceInputSettingsPage
module.exports = function(H) {
  // F1872
  function make1872(env) {
    return H.capture(function module1871(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make13011(scope);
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
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[0];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[8];
      const imported12 = metroRequire(value18);
      scope[8] = imported12;
      const value19 = {loading: true, outcome: null};
      scope[9] = value19;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value20 = {card: null, groupTitle: null, row: null, rowDivided: null, rowMain: null, rowTitle: null, rowSummary: null, tick: null, hint: null, actions: null, usageCard: null, usageTitle: null, usageLine: null, footnote: null, grow: null};
      const value21 = {width: "100%", borderRadius: 16, borderCurve: "continuous", overflow: "hidden"};
      value20.card = value21;
      const value22 = {fontSize: 12.5, fontWeight: "600", marginHorizontal: 16, marginBottom: 6, marginTop: 4};
      value20.groupTitle = value22;
      const value23 = {flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 16, paddingVertical: 14};
      value20.row = value23;
      const value24 = {borderTopWidth: null};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value24.borderTopWidth = get_hairlineWidth;
      value20.rowDivided = value24;
      const value25 = {flex: 1, minWidth: 0, gap: 2};
      value20.rowMain = value25;
      const value26 = {fontSize: 15, fontWeight: "600"};
      value20.rowTitle = value26;
      const value27 = {fontSize: 12.5, lineHeight: 18};
      value20.rowSummary = value27;
      const value28 = {width: 22, height: 22, borderRadius: 11, borderWidth: 1, alignItems: "center", justifyContent: "center"};
      value20.tick = value28;
      const value29 = {fontSize: 12.5, lineHeight: 19, marginHorizontal: 16};
      value20.hint = value29;
      const value30 = {flexDirection: "row", justifyContent: "flex-start", paddingHorizontal: 8};
      value20.actions = value30;
      const value31 = {paddingHorizontal: 16, paddingVertical: 14, gap: 4};
      value20.usageCard = value31;
      const value32 = {fontSize: 15, fontWeight: "600"};
      value20.usageTitle = value32;
      const value33 = {fontSize: 12.5, lineHeight: 19};
      value20.usageLine = value33;
      const value34 = {fontSize: 12, lineHeight: 18, marginHorizontal: 16};
      value20.footnote = value34;
      const value35 = {flex: 1};
      value20.grow = value35;
      const value36 = Reflect.apply(get_create, get_StyleSheet, [value20]);
      scope[10] = value36;
      return void 0;
    }, env);
  }

  // F13011 · VoiceInputSettingsPage
  function make13011(env) {
    return H.capture(function VoiceInputSettingsPage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51;
      r0 = null;
      return r0;
    }, env);
  }

  // F24147
  function make24147(env) {
    return H.capture(function fn24147(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F24148
  function make24148(env) {
    return H.capture(function fn24148() {
      return make32570(env);
    }, env);
  }

  // F24149
  function make24149(env) {
    return H.capture(function fn24149() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      if (!(r3)) {
        r3 = [];
      }
      r2 = r3.filter;
      r0 = void 0;
      r1 = make32571(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F24150
  function make24150(env) {
    return H.capture(function fn24150(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F24151
  function make24151(env) {
    return H.capture(function fn24151() {
      const value = env[7];
      value.current = true;
      const value2 = env[9];
      value2(false);
      return void 0;
    }, env);
  }

  // F24152
  function make24152(env) {
    return H.capture(function fn24152(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[13];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.setVoiceInputEnabled;
      r3 = Reflect.apply(r3, r0, [r2]);
      if (r2) {
        r2 = env;
        r2 = r2[9];
        r1 = true;
        r2 = Reflect.apply(r2, r0, [r1]);
      }
      return r0;
    }, env);
  }

  // F24153
  function make24153(env) {
    return H.capture(function fn24153() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make32576(scope));
    }, env);
  }

  // F24154 · onPress
  function make24154(env) {
    return H.capture(function onPress() {
      const value = env[10];
      value("");
      return void 0;
    }, env);
  }

  // F24155
  function make24155(env) {
    return H.capture(function fn24155(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r6 = H.scope(env);
            r2 = arg1;
            r6[0] = r2;
            r4 = r13[3];
            r3 = r2.deviceId;
            r7 = r13[4];
            r5 = r2.deviceId;
            r5 = r7[r5];
            r10 = null;
            if (!(r5 == r10)) { block = 48; continue; }
            r7 = env.p;
            r5 = r7[9];
          case 48:
            r9 = r5.outcome;
            r7 = H.scope(null);
            r0 = void 0;
            r7[0] = r0;
            if (r9) { block = 84; continue; }
            r11 = {status: "settings.voiceInput.page.checking", hint: ""};
            block = 260; continue;
          case 84:
            r12 = r9.kind;
            r8 = "ready";
            if (r8 === r12) { block = 193; continue; }
            r8 = "disabled";
            if (r8 === r12) { block = 181; continue; }
            r8 = "no-provider";
            if (r8 === r12) { block = 169; continue; }
            r8 = "old-plugin";
            if (r8 === r12) { block = 157; continue; }
            r8 = "offline";
            if (r8 === r12) { block = 145; continue; }
            r11 = {status: "settings.voiceInput.page.statusError", hint: "settings.voiceInput.page.hintError"};
            block = 260; continue;
          case 145:
            r11 = {status: "settings.voiceInput.page.statusOffline", hint: "settings.voiceInput.page.hintOffline"};
            block = 260; continue;
          case 157:
            r11 = {status: "settings.voiceInput.page.statusOldPlugin", hint: "settings.voiceInput.page.hintOldPlugin"};
            block = 260; continue;
          case 169:
            r11 = {status: "settings.voiceInput.page.statusNoProvider", hint: "settings.voiceInput.page.hintNoProvider"};
            block = 260; continue;
          case 181:
            r11 = {status: "settings.voiceInput.page.statusDisabled", hint: "settings.voiceInput.page.hintDisabled"};
            block = 260; continue;
          case 193:
            r8 = r9.capabilities;
            r8 = r8.default;
            r7[0] = r8;
            r9 = r9.capabilities;
            r12 = r9.providers;
            r9 = r12.find;
            r7 = make24147(r7);
            r7 = Reflect.apply(r9, r12, [r7]);
            if (!r7) { block = 243; continue; }
            r8 = r7.name;
          case 243:
            r7 = {status: "settings.voiceInput.page.statusReady", hint: "", provider: null};
            r7.provider = r8;
            r11 = r7;
          case 260:
            r7 = r5.loading;
            if (!r7) { block = 293; continue; }
            r5 = r5.outcome;
            if (r5) { block = 293; continue; }
            r7 = r13[1];
            r5 = "settings.voiceInput.page.checking";
            r19 = Reflect.apply(r7, r0, [r5]);
            block = 336; continue;
          case 293:
            r8 = r13[1];
            r7 = r11.status;
            r9 = r11.provider;
            r5 = void 0;
            if (!r9) { block = 330; continue; }
            r9 = {provider: null};
            r11 = r11.provider;
            r9.provider = r11;
            r5 = r9;
          case 330:
            r19 = Reflect.apply(r8, r0, [r7, r5]);
          case 336:
            r1 = r4 === r3;
            r11 = env.p;
            r12 = r11[8];
            r5 = r12.jsxs;
            r8 = r11[4];
            r4 = r8.TouchableOpacity;
            r3 = {onPress: null, style: null, activeOpacity: 0.7, accessibilityRole: "radio", accessibilityState: null, accessibilityLabel: null, children: null};
            r6 = make32577(r6);
            r3.onPress = r6;
            r7 = r11[10];
            r9 = r7.row;
            r6 = [];
            r6[0] = r9;
            r9 = r7.rowDivided;
            r6[1] = r9;
            r9 = {borderTopColor: null};
            r14 = r13[2];
            r13 = r14.border;
            r9.borderTopColor = r13;
            r6[2] = r9;
            r3.style = r6;
            r6 = {selected: null};
            r6.selected = r1;
            r3.accessibilityState = r6;
            r9 = r2.remark;
            if (r9) { block = 462; continue; }
            r9 = "";
          case 462:
            r6 = r9.trim;
            r13 = Reflect.apply(r6, r9, []);
            if (r13) { block = 506; continue; }
            r9 = r2.name;
            if (r9) { block = 486; continue; }
            r9 = "";
          case 486:
            r6 = r9.trim;
            r6 = Reflect.apply(r6, r9, []);
            if (r6) { block = 503; continue; }
            r6 = r2.deviceId;
          case 503:
            r13 = r6;
          case 506:
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r9 = r6.concat;
            r6 = " · ";
            r21 = "";
            r6 = Reflect.apply(r9, r21, [r13, r6, r19]);
            r3.accessibilityLabel = r6;
            r13 = r12.jsxs;
            r9 = r8.View;
            r6 = {style: null, children: null};
            r15 = r7.rowMain;
            r6.style = r15;
            r18 = r12.jsx;
            r16 = r11[7];
            r17 = r16.default;
            r15 = {style: null, numberOfLines: 1, children: null};
            r22 = r7.rowTitle;
            r20 = [];
            r20[0] = r22;
            r22 = {color: null};
            r23 = r14.text;
            r22.color = r23;
            r20[1] = r22;
            r15.style = r20;
            r22 = r2.remark;
            if (r22) { block = 637; continue; }
            r22 = r21;
          case 637:
            r20 = r22.trim;
            r20 = Reflect.apply(r20, r22, []);
            if (r20) { block = 680; continue; }
            r22 = r2.name;
            if (r22) { block = 660; continue; }
            r22 = r21;
          case 660:
            r21 = r22.trim;
            r21 = Reflect.apply(r21, r22, []);
            if (r21) { block = 677; continue; }
            r21 = r2.deviceId;
          case 677:
            r20 = r21;
          case 680:
            r15.children = r20;
            r17 = Reflect.apply(r18, r0, [r17, r15]);
            r15 = [];
            r15[0] = r17;
            r18 = r12.jsx;
            r17 = r16.default;
            r16 = {style: null, numberOfLines: 2, children: null};
            r21 = r7.rowSummary;
            r20 = [];
            r20[0] = r21;
            r21 = {color: null};
            r22 = r14.textSecondary;
            r21.color = r22;
            r20[1] = r21;
            r16.style = r20;
            r16.children = r19;
            r16 = Reflect.apply(r18, r0, [r17, r16]);
            r15[1] = r16;
            r6.children = r15;
            r9 = Reflect.apply(r13, r0, [r9, r6]);
            r6 = [];
            r6[0] = r9;
            r9 = r12.jsx;
            r8 = r8.View;
            r7 = r7.tick;
            r13 = [];
            r13[0] = r7;
            if (r1) { block = 821; continue; }
            r16 = r14.border;
            block = 826; continue;
          case 821:
            r16 = r14.primary;
          case 826:
            r7 = {style: null, children: null};
            r15 = {borderColor: null};
            r15.borderColor = r16;
            r13[1] = r15;
            r7.style = r13;
            r10 = null;
            if (!r1) { block = 908; continue; }
            r13 = r12.jsx;
            r12 = r11[0];
            r11 = r11[1];
            r11 = r11[15];
            r11 = Reflect.apply(r12, r0, [r11]);
            r12 = r11.IconCheckOutline16;
            r11 = {size: 14, color: null};
            r14 = r14.primary;
            r11.color = r14;
            r10 = Reflect.apply(r13, r0, [r12, r11]);
          case 908:
            r7.children = r10;
            r7 = Reflect.apply(r9, r0, [r8, r7]);
            r6[1] = r7;
            r3.children = r6;
            r2 = r2.deviceId;
            r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
            return r2;
        }
      }
    }, env);
  }

  // F24156 · onPress
  function make24156(env) {
    return H.capture(function onPress() {
      const value = env[11];
      value();
      return void 0;
    }, env);
  }

  // F32570
  function make32570(env) {
    return H.capture(function fn32570() {
      const value = env[7];
      value.current = false;
      return void 0;
    }, env);
  }

  // F32571
  function make32571(env) {
    return H.capture(function fn32571(arg1) {
      const get_enabled = arg1.enabled;
      return get_enabled !== false;
    }, env);
  }

  // F32572
  function make32572(env) {
    return H.capture(function fn32572(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make36914(scope));
    }, env);
  }

  // F32573
  function make32573(env) {
    return H.capture(function fn32573(arg1) {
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

  // F32574
  function make32574(env) {
    return H.capture(function fn32574(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      return H.generator(make36915(scope));
    }, env);
  }

  // F32575
  function make32575(env) {
    return H.capture(function fn32575(arg1) {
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

  // F32576 · ?anon_0_
  function make32576(env) {
    return H.capture(function fn32576() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 399; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = true;
              r9 = void 0;
              r8 = false;
              if (r13 === r7) { block = 365; continue; }
            case 53:
              handler = 330;
              r2 = r4;
              r1[4] = r4;
              r13 = r1[1];
              if (r12 === r13) { block = 241; continue; }
              if (r5 === r13) { block = 199; continue; }
              if (r3 === r5) { block = 190; continue; }
              if (r3 === r4) { block = 138; continue; }
              r1[3] = r12;
              r13 = r1[0];
              r13 = r13[7];
              r13 = r13.current;
              if (!r13) { block = 119; continue; }
              r13 = r1[0];
              r13 = r13[6];
              r13 = Reflect.apply(r13, r9, [r8]);
            case 119:
              handler = 330;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: void 0, done: true};
              return r13;
            case 138:
              handler = 330;
              r1[3] = r12;
              r13 = r1[0];
              r13 = r13[7];
              r13 = r13.current;
              if (!r13) { block = 171; continue; }
              r13 = r1[0];
              r13 = r13[6];
              r13 = Reflect.apply(r13, r9, [r8]);
            case 171:
              handler = 330;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 190:
              handler = 330;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 199:
              handler = 330;
              r14 = r1[0];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r12;
              r14 = r14[7];
              r14 = r14.current;
              if (!r14) { block = 239; continue; }
              r14 = r1[0];
              r14 = r14[6];
              r14 = Reflect.apply(r14, r9, [r8]);
            case 239:
              handler = 330;
              throw r13;
            case 241:
              handler = 330;
              if (r3 === r5) { block = 321; continue; }
              if (r3 === r4) { block = 302; continue; }
              r1[0] = r11;
              r13 = r11[6];
              r13 = Reflect.apply(r13, r9, [r10]);
              r1[3] = r5;
              r13 = r11[9];
              r14 = Reflect.apply(r13, r9, [r10]);
              r1[1] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 302:
              handler = 330;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 321:
              handler = 330;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 330:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[2] = r13;
              r13 = r1[3];
              if (r12 === r13) { block = 356; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 356:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 365:
              handler = -1;
              if (r3 === r5) { block = 397; continue; }
              if (r3 === r4) { block = 385; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 385:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 397:
              handler = -1;
              throw r0;
            case 399:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32577 · onPress
  function make32577(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[10];
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      value(get_deviceId);
      return void 0;
    }, env);
  }

  // F36914 · ?anon_0_
  function make36914(env) {
    return H.capture(function fn36914(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 485; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 448; continue; }
              handler = 437;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r10 = 0;
              if (r10 === r7) { block = 245; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 437;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 437;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 437;
              if (r3 === r5) { block = 236; continue; }
              if (r3 === r4) { block = 217; continue; }
              r8 = r1[1];
              r7 = r1[2];
              r7 = r7.p.p;
              r11 = r7[0];
              r7 = r7[1];
              r9 = r7[12];
              r7 = void 0;
              r9 = Reflect.apply(r11, r7, [r9]);
              r9 = r9.refreshVoiceAvailability;
              r8 = r8[0];
              r9 = Reflect.apply(r9, r7, [r8]);
              r8 = r9.catch;
              r7 = make38400(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 217:
              handler = 437;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 236:
              handler = 437;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 245:
              handler = 437;
              r5 = 1;
              if (r3 === r5) { block = 428; continue; }
              if (r3 === r4) { block = 409; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = r7.p;
              r7 = H.scope(r8);
              r1[1] = r7;
              r9 = r1[0];
              r7[0] = r9;
              r11 = r8[8];
              r7[1] = r11;
              r9 = r11.length;
              if (r9 === r10) { block = 390; continue; }
              r9 = r8[5];
              r12 = void 0;
              r8 = make38398(r7);
              r8 = Reflect.apply(r9, r12, [r8]);
              r8 = globalThis;
              r9 = H.globalValue("Promise");
              r8 = r9.all;
              r10 = r11.map;
              r7 = make38399(r7);
              r7 = Reflect.apply(r7, r12, []);
              r7 = Reflect.apply(r10, r11, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 390:
              handler = 437;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 409:
              handler = 437;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 428:
              handler = 437;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 437:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 448:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 483; continue; }
              if (r3 === r4) { block = 471; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 471:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 483:
              handler = -1;
              throw r0;
            case 485:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36915 · ?anon_0_
  function make36915(env) {
    return H.capture(function fn36915(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 809; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r14 = 0;
              r13 = env.p;
              r12 = void 0;
              r11 = r13.p.p;
              r5 = 1;
              r10 = true;
              r9 = false;
              r8 = 4;
              if (r15 === r7) { block = 775; continue; }
            case 60:
              handler = 740;
              r2 = r4;
              r1[6] = r4;
              r15 = r1[5];
              if (r14 === r15) { block = 623; continue; }
              if (r5 === r15) { block = 476; continue; }
              if (r4 === r15) { block = 426; continue; }
              if (r7 === r15) { block = 239; continue; }
              if (r3 === r5) { block = 230; continue; }
              if (r3 === r4) { block = 170; continue; }
              r1[4] = r14;
              r15 = r1[2];
              r15 = r15.p;
              r15 = r15[7];
              r15 = r15.current;
              if (!r15) { block = 151; continue; }
              r15 = r1[2];
              r15 = r15.p;
              r15 = r15[6];
              r15 = Reflect.apply(r15, r12, [r9]);
            case 151:
              handler = 740;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: void 0, done: true};
              return r15;
            case 170:
              handler = 740;
              r1[4] = r14;
              r15 = r1[2];
              r15 = r15.p;
              r15 = r15[7];
              r15 = r15.current;
              if (!r15) { block = 211; continue; }
              r15 = r1[2];
              r15 = r15.p;
              r15 = r15[6];
              r15 = Reflect.apply(r15, r12, [r9]);
            case 211:
              handler = 740;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 230:
              handler = 740;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 239:
              handler = 740;
              if (r3 === r5) { block = 417; continue; }
              if (r3 === r4) { block = 357; continue; }
              r15 = r1[1];
              r15[1] = r0;
              r16 = r15[1];
              if (!r16) { block = 294; continue; }
              r16 = r15[0];
              if (!r16) { block = 294; continue; }
              r16 = r1[2];
              r16 = r16.p;
              r16 = r16[5];
              r15 = make38402(r15);
              r15 = Reflect.apply(r16, r12, [r15]);
            case 294:
              handler = 740;
              r15 = r1[2];
              r15 = r15.p.p;
              r16 = r15[0];
              r15 = r15[1];
              r15 = r15[12];
              r15 = Reflect.apply(r16, r12, [r15]);
              r15 = r15.refreshVoiceAvailability;
              r16 = Reflect.apply(r15, r12, [r10]);
              r1[5] = r8;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 357:
              handler = 740;
              r1[4] = r14;
              r15 = r1[2];
              r15 = r15.p;
              r15 = r15[7];
              r15 = r15.current;
              if (!r15) { block = 398; continue; }
              r15 = r1[2];
              r15 = r15.p;
              r15 = r15[6];
              r15 = Reflect.apply(r15, r12, [r9]);
            case 398:
              handler = 740;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 417:
              handler = 740;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 426:
              handler = 740;
              r16 = r1[2];
              r15 = r1[3];
              r6 = r15;
              r1[4] = r14;
              r16 = r16.p;
              r16 = r16[7];
              r16 = r16.current;
              if (!r16) { block = 474; continue; }
              r16 = r1[2];
              r16 = r16.p;
              r16 = r16[6];
              r16 = Reflect.apply(r16, r12, [r9]);
            case 474:
              handler = 740;
              throw r15;
            case 476:
              handler = 740;
              if (r3 === r5) { block = 614; continue; }
              if (r3 === r4) { block = 595; continue; }
              r15 = r1[2];
              r15 = r15.p;
              r15 = r15[6];
              r15 = Reflect.apply(r15, r12, [r10]);
              r15 = r1[1];
              r16 = r1[2];
              r1[4] = r5;
              r16 = r16.p.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[12];
              r16 = Reflect.apply(r17, r12, [r16]);
              r16 = r16.probeVoiceDevice;
              r15 = r15[0];
              r17 = Reflect.apply(r16, r12, [r15, r10]);
              r16 = r17.catch;
              r15 = make38401(r12);
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[5] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 595:
              handler = 740;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 614:
              handler = 740;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 623:
              handler = 740;
              if (r3 === r5) { block = 731; continue; }
              if (r3 === r4) { block = 712; continue; }
              r1[2] = r13;
              r15 = H.scope(null);
              r1[1] = r15;
              r16 = r1[0];
              r15[0] = r16;
              r15[1] = r12;
              r17 = r11[0];
              r15 = r11[1];
              r15 = r15[13];
              r15 = Reflect.apply(r17, r12, [r15]);
              r15 = r15.setVoiceDeviceId;
              r16 = Reflect.apply(r15, r12, [r16]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 712:
              handler = 740;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 731:
              handler = 740;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 740:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[3] = r15;
              r15 = r1[4];
              if (r14 === r15) { block = 766; continue; }
              r1[5] = r4;
              block = 60; continue;
            case 766:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 775:
              handler = -1;
              if (r3 === r5) { block = 807; continue; }
              if (r3 === r4) { block = 795; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 795:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 807:
              handler = -1;
              throw r0;
            case 809:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38398
  function make38398(env) {
    return H.capture(function fn38398(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = arg1;
              r0 = {};
              r11 = r0;
              r10 = r5;
              r1 = H.spread(r11, r10);
              r1 = env;
              r1 = r1[1];
              r4 = r1;
              r2 = H.begin(r4);
              r3 = null;
              r1 = void 0;
            case 32:
              handler = -1;
              r6 = r4;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r1) { block = 104; continue; }
              handler = 97;
              r7 = r6.deviceId;
              r6 = r6.deviceId;
              r6 = r5[r6];
              r9 = r6 == r3;
              r8 = void 0;
              if (r9) { block = 75; continue; }
              r8 = r6.outcome;
            case 75:
              handler = 97;
              if (!(r8 == r3)) { block = 81; continue; }
              r8 = null;
            case 81:
              handler = 97;
              r6 = {loading: true, outcome: null};
              r6.outcome = r8;
              r0[r7] = r6;
              block = 32; continue;
            case 97:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 104:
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

  // F38399
  function make38399(env) {
    return H.capture(function fn38399() {
      const scope = H.scope(env);
      const value = env.p.p;
      const value2 = value[2];
      const get_default = value2.default;
      const value3 = make38954(scope);
      const value4 = get_default(value3);
      scope[0] = value4;
      return make38955(scope);
    }, env);
  }

  // F38400
  function make38400(env) {
    return H.capture(function fn38400() {
      return null;
    }, env);
  }

  // F38401
  function make38401(env) {
    return H.capture(function fn38401() {
      return null;
    }, env);
  }

  // F38402
  function make38402(env) {
    return H.capture(function fn38402(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const value3 = {loading: false, outcome: null};
      const value4 = env[1];
      value3.outcome = value4;
      H.own(value, value2, value3, true);
      return value;
    }, env);
  }

  // F38954
  function make38954(env) {
    return H.capture(function fn38954(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make39207(scope));
    }, env);
  }

  // F38955
  function make38955(env) {
    return H.capture(function fn38955(arg1) {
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

  // F39207 · ?anon_0_
  function make39207(env) {
    return H.capture(function fn39207(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 401; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 364; continue; }
              handler = 353;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 192; continue; }
              r5 = 1;
              if (r3 === r5) { block = 183; continue; }
              if (r3 === r4) { block = 164; continue; }
              r7 = r1[1];
              r5 = r1[2];
              r7[1] = r0;
              r5 = r5.p.p;
              r5 = r5[7];
              r5 = r5.current;
              if (r5) { block = 117; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 117:
              handler = 353;
              r5 = r1[1];
              r7 = r1[2];
              r7 = r7.p.p;
              r8 = r7[5];
              r7 = void 0;
              r5 = make39290(r5);
              r5 = Reflect.apply(r8, r7, [r5]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 164:
              handler = 353;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 183:
              handler = 353;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 192:
              handler = 353;
              r5 = 1;
              if (r3 === r5) { block = 344; continue; }
              if (r3 === r4) { block = 325; continue; }
              r8 = env.p;
              r1[2] = r8;
              r10 = H.scope(null);
              r1[1] = r10;
              r9 = r1[0];
              r10[0] = r9;
              r7 = void 0;
              r10[1] = r7;
              r10 = r8.p.p.p;
              r11 = r10[0];
              r10 = r10[1];
              r10 = r10[12];
              r10 = Reflect.apply(r11, r7, [r10]);
              r10 = r10.probeVoiceDevice;
              r9 = r9.deviceId;
              r8 = r8.p;
              r8 = r8[0];
              r9 = Reflect.apply(r10, r7, [r9, r8]);
              r8 = r9.catch;
              r7 = make39289(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 325:
              handler = 353;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 344:
              handler = 353;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 353:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 364:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 399; continue; }
              if (r3 === r4) { block = 387; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 387:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 399:
              handler = -1;
              throw r0;
            case 401:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39289
  function make39289(env) {
    return H.capture(function fn39289() {
      return {kind: "error"};
    }, env);
  }

  // F39290
  function make39290(env) {
    return H.capture(function fn39290(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      const value3 = {loading: false, outcome: null};
      const value4 = env[1];
      value3.outcome = value4;
      H.own(value, get_deviceId, value3, true);
      return value;
    }, env);
  }

  return make1872(void 0);
};
