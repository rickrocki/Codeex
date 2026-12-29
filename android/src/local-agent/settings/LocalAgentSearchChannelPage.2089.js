// Metro 2089 · LocalAgentSearchChannelPage
module.exports = function(H) {
  // F2090
  function make2090(env) {
    return H.capture(function module2089(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make14662(scope);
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
      const value18 = dependencies[0];
      const imported12 = metroRequire(value18);
      const get_default6 = imported12.default;
      const value19 = dependencies[8];
      const imported13 = metroRequire(value19);
      const value20 = Reflect.apply(get_default6, imported12, [imported13]);
      scope[8] = value20;
      const value21 = dependencies[9];
      const imported14 = metroRequire(value21);
      scope[9] = imported14;
      const value22 = ["bocha", "tavily"];
      scope[10] = value22;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value23 = {fieldLabel: null, card: null, separator: null, vendorRow: null, vendorName: null, field: null, hint: null, actions: null, actionPrimary: null, actionSecondary: null};
      const value24 = {fontSize: 13, marginBottom: 8, marginTop: 4};
      value23.fieldLabel = value24;
      const value25 = {width: "100%", borderRadius: 16, borderCurve: "continuous", paddingHorizontal: 16, paddingVertical: 2, overflow: "hidden"};
      value23.card = value25;
      const value26 = {height: null};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value26.height = get_hairlineWidth;
      value23.separator = value26;
      const value27 = {minHeight: 48, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 10};
      value23.vendorRow = value27;
      const value28 = {flex: 1, minWidth: 0, fontSize: 15, lineHeight: 21};
      value23.vendorName = value28;
      const value29 = {marginTop: 18};
      value23.field = value29;
      const value30 = {marginTop: 6, paddingHorizontal: 2, fontSize: 12, lineHeight: 18};
      value23.hint = value30;
      const value31 = {flexDirection: "row", gap: 10, marginTop: 28};
      value23.actions = value31;
      const value32 = {flex: 2};
      value23.actionPrimary = value32;
      const value33 = {flex: 1};
      value23.actionSecondary = value33;
      const value34 = Reflect.apply(get_create, get_StyleSheet, [value23]);
      scope[11] = value34;
      return void 0;
    }, env);
  }

  // F14662 · LocalAgentSearchChannelPage
  function make14662(env) {
    return H.capture(function LocalAgentSearchChannelPage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, step;
      r9 = env;
      r24 = H.scope(env);
      r5 = arg1;
      r6 = r5.channelId;
      r13 = r5.onBack;
      r24[0] = r13;
      r12 = r5.registerLeave;
      r1 = void 0;
      r24[1] = r1;
      r24[2] = r1;
      r24[3] = r1;
      r24[4] = r1;
      r24[5] = r1;
      r24[6] = r1;
      r24[7] = r1;
      r24[8] = r1;
      r24[9] = r1;
      r24[10] = r1;
      r24[11] = r1;
      r24[12] = r1;
      r24[13] = r1;
      r24[14] = r1;
      r29 = r9[0];
      r27 = r9[1];
      r5 = r27[10];
      r5 = Reflect.apply(r29, r1, [r5]);
      r5 = r5.useT;
      r26 = Reflect.apply(r5, r1, []);
      r24[1] = r26;
      r5 = r27[11];
      r5 = Reflect.apply(r29, r1, [r5]);
      r5 = r5.useTheme;
      r5 = Reflect.apply(r5, r1, []);
      r36 = r5.colors;
      r24[2] = r36;
      r20 = null;
      r21 = null;
      if (r6) {
        r5 = r27[12];
        r5 = Reflect.apply(r29, r1, [r5]);
        r5 = r5.searchChannelById;
        r21 = Reflect.apply(r5, r1, [r6]);
      }
      r24[3] = r21;
      r5 = r9[3];
      r7 = r5.useState;
      r2 = r21 == r20;
      r6 = void 0;
      if (!(r2)) {
        r6 = r21.vendor;
      }
      if (!(!(r6 == r20))) {
        r8 = r9[10];
        r6 = r8[0];
      }
      r7 = Reflect.apply(r7, r1, [r6]);
      r8 = r7;
      r6 = H.begin(r8);
      r7 = r8;
      step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
      r10 = r6;
      r2 = r10 === r1;
      r28 = void 0;
      if (!(r2)) {
        r28 = r7;
      }
      r24[4] = r28;
      r7 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
        r10 = r6;
        r3 = r10 === r1;
        r7 = void 0;
        r2 = r3;
        if (!(r3)) {
          r7 = r8;
          r2 = r3;
        }
      }
      r24[5] = r7;
      if (!(r2)) {
        H.close(r6, false);
      }
      r7 = r5.useState;
      r2 = r21 == r20;
      r6 = void 0;
      if (!(r2)) {
        r6 = r21.apiKey;
      }
      if (!(!(r6 == r20))) {
        r6 = "";
      }
      r8 = Reflect.apply(r7, r1, [r6]);
      r7 = r8;
      r6 = H.begin(r7);
      r8 = r7;
      step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
      r10 = r6;
      r2 = r10 === r1;
      r35 = void 0;
      if (!(r2)) {
        r35 = r8;
      }
      r24[6] = r35;
      r34 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r1;
        r34 = void 0;
        r2 = r3;
        if (!(r3)) {
          r34 = r7;
          r2 = r3;
        }
      }
      if (!(r2)) {
        H.close(r6, false);
      }
      r7 = r5.useState;
      r2 = r21 == r20;
      r6 = void 0;
      if (!(r2)) {
        r6 = r21.baseUrl;
      }
      if (!(!(r6 == r20))) {
        r6 = "";
      }
      r8 = Reflect.apply(r7, r1, [r6]);
      r7 = r8;
      r6 = H.begin(r7);
      r8 = r7;
      step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
      r10 = r6;
      r2 = r10 === r1;
      r31 = void 0;
      if (!(r2)) {
        r31 = r8;
      }
      r24[7] = r31;
      r30 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r7 = step.value; } else { r6 = r7 = void 0; };
        r8 = r6;
        r3 = r8 === r1;
        r30 = void 0;
        r2 = r3;
        if (!(r3)) {
          r30 = r7;
          r2 = r3;
        }
      }
      r24[8] = r30;
      if (!(r2)) {
        H.close(r6, false);
      }
      r5 = r5.useState;
      r2 = false;
      r6 = Reflect.apply(r5, r1, [r2]);
      r7 = r6;
      r5 = H.begin(r7);
      r6 = r7;
      step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
      r8 = r5;
      r2 = r8 === r1;
      r15 = void 0;
      if (!(r2)) {
        r15 = r6;
      }
      r24[9] = r15;
      r6 = void 0;
      if (!(r2)) {
        step = H.next(r5); if (step) { r7 = step.value; } else { r5 = r7 = void 0; };
        r8 = r5;
        r3 = r8 === r1;
        r6 = void 0;
        r2 = r3;
        if (!(r3)) {
          r6 = r7;
          r2 = r3;
        }
      }
      r24[10] = r6;
      if (!(r2)) {
        H.close(r5, false);
      }
      r5 = r35.trim;
      r5 = Reflect.apply(r5, r35, []);
      r5 = r5.length;
      r0 = 0;
      r2 = r5 > r0;
      r24[11] = r2;
      if (!(r21)) {
        r5 = globalThis;
        r6 = H.globalValue("Boolean");
        r5 = r35.trim;
        r5 = Reflect.apply(r5, r35, []);
        if (!(r5)) {
          r7 = r31.trim;
          r5 = Reflect.apply(r7, r31, []);
        }
        r16 = Reflect.apply(r6, r1, [r5]);
        if (!(r16)) {
          r5 = r9[10];
          r5 = r5[0];
          r16 = r28 !== r5;
        }
      } else {
        r5 = r21.vendor;
        r3 = r28 !== r5;
        if (!(r3)) {
          r5 = r21.apiKey;
          r3 = r35 !== r5;
        }
        if (!(r3)) {
          r5 = r21.baseUrl;
          r3 = r31 !== r5;
        }
        r16 = r3;
      }
      r5 = make25402(r24);
      r24[12] = r5;
      r5 = H.scope(r24);
      r5[0] = r1;
      r6 = r9[2];
      r8 = r6.default;
      r7 = make33148(r5);
      r7 = Reflect.apply(r8, r1, [r7]);
      r5[0] = r7;
      r14 = make33149(r5);
      r24[13] = r14;
      r5 = H.scope(r24);
      r5[0] = r1;
      r7 = r6.default;
      r6 = make33150(r5);
      r6 = Reflect.apply(r7, r1, [r6]);
      r5[0] = r6;
      r5 = make33151(r5);
      r24[14] = r5;
      r10 = r9[9];
      r7 = r10.jsxs;
      r5 = r9[4];
      r6 = r5.View;
      r17 = r10.jsx;
      r25 = r9[8];
      r11 = r25.default;
      r8 = {style: null, children: null};
      r23 = r9[11];
      r19 = r23.fieldLabel;
      r18 = [];
      r18[0] = r19;
      r19 = {color: null};
      r22 = r36.textSecondary;
      r19.color = r22;
      r18[1] = r19;
      r8.style = r18;
      r18 = "localAgentChat.search.vendorLabel";
      r18 = Reflect.apply(r26, r1, [r18]);
      r8.children = r18;
      r11 = Reflect.apply(r17, r1, [r11, r8]);
      r8 = [];
      r8[0] = r11;
      r18 = r10.jsx;
      r17 = r5.View;
      r11 = {style: null, children: null};
      r22 = r23.card;
      r19 = [];
      r19[0] = r22;
      r22 = {backgroundColor: null};
      r32 = r36.cardBg;
      r22.backgroundColor = r32;
      r19[1] = r22;
      r11.style = r19;
      r32 = r9[10];
      r22 = r32.map;
      r19 = make25403(r24);
      r19 = Reflect.apply(r22, r32, [r19]);
      r11.children = r19;
      r11 = Reflect.apply(r18, r1, [r17, r11]);
      r8[1] = r11;
      r18 = r10.jsxs;
      r17 = r5.View;
      r11 = {style: null, children: null};
      r19 = r23.field;
      r11.style = r19;
      r33 = r10.jsx;
      r19 = r9[7];
      r32 = r19.default;
      r22 = {label: null, value: null, onChangeText: null, placeholder: null, autoCapitalize: "none", autoCorrect: false, secureTextEntry: true, editable: null};
      r37 = "localAgentChat.search.keyLabel";
      r37 = Reflect.apply(r26, r1, [r37]);
      r22.label = r37;
      r22.value = r35;
      r22.onChangeText = r34;
      r34 = "localAgentChat.search.keyPlaceholder";
      r34 = Reflect.apply(r26, r1, [r34]);
      r22.placeholder = r34;
      r3 = !r15;
      r22.editable = r3;
      r32 = Reflect.apply(r33, r1, [r32, r22]);
      r22 = [];
      r22[0] = r32;
      r33 = r10.jsx;
      r32 = r25.default;
      r25 = {style: null, children: null};
      r35 = r23.hint;
      r34 = [];
      r34[0] = r35;
      r35 = {color: null};
      r36 = r36.textMuted;
      r35.color = r36;
      r34[1] = r35;
      r25.style = r34;
      r34 = "localAgentChat.search.keyHint";
      r34 = Reflect.apply(r26, r1, [r34]);
      r25.children = r34;
      r25 = Reflect.apply(r33, r1, [r32, r25]);
      r22[1] = r25;
      r11.children = r22;
      r11 = Reflect.apply(r18, r1, [r17, r11]);
      r8[2] = r11;
      r18 = r10.jsx;
      r17 = r5.View;
      r11 = {style: null, children: null};
      r22 = r23.field;
      r11.style = r22;
      r25 = r10.jsx;
      r22 = r19.default;
      r19 = {label: null, value: null, onChangeText: null, placeholder: null, autoCapitalize: "none", autoCorrect: false, editable: null};
      r32 = "localAgentChat.search.baseUrlLabel";
      r32 = Reflect.apply(r26, r1, [r32]);
      r19.label = r32;
      r19.value = r31;
      r19.onChangeText = r30;
      r27 = r27[12];
      r27 = Reflect.apply(r29, r1, [r27]);
      r27 = r27.officialSearchBaseUrl;
      r27 = Reflect.apply(r27, r1, [r28]);
      r19.placeholder = r27;
      r3 = !r15;
      r19.editable = r3;
      r19 = Reflect.apply(r25, r1, [r22, r19]);
      r11.children = r19;
      r11 = Reflect.apply(r18, r1, [r17, r11]);
      r8[3] = r11;
      r18 = r10.jsxs;
      r17 = r5.View;
      r11 = {style: null, children: null};
      r5 = r23.actions;
      r11.style = r5;
      r25 = r10.jsx;
      r5 = r9[6];
      r22 = r5.default;
      r19 = {title: null, disabled: null, loading: null, onPress: null, style: null};
      r27 = "common.save";
      r27 = Reflect.apply(r26, r1, [r27]);
      r19.title = r27;
      r3 = !r2;
      r19.disabled = r3;
      r19.loading = r15;
      r27 = make25404(r24);
      r19.onPress = r27;
      r27 = r23.actionPrimary;
      r19.style = r27;
      r22 = Reflect.apply(r25, r1, [r22, r19]);
      r19 = [];
      r19[0] = r22;
      r20 = null;
      if (r21) {
        r22 = r10.jsx;
        r21 = r5.default;
        r5 = {variant: "danger", title: null, disabled: null, onPress: null, style: null};
        r25 = "common.delete";
        r25 = Reflect.apply(r26, r1, [r25]);
        r5.title = r25;
        r5.disabled = r15;
        r24 = make25405(r24);
        r5.onPress = r24;
        r23 = r23.actionSecondary;
        r5.style = r23;
        r20 = Reflect.apply(r22, r1, [r21, r5]);
      }
      r5 = {children: null};
      r19[1] = r20;
      r11.children = r19;
      r11 = Reflect.apply(r18, r1, [r17, r11]);
      r8[4] = r11;
      r11 = r10.jsx;
      r9 = r9[5];
      r10 = r9.default;
      r9 = {dirty: null, busy: null, canSave: null, onSave: null, onLeave: null, register: null};
      r9.dirty = r16;
      r9.busy = r15;
      r9.canSave = r2;
      r9.onSave = r14;
      r9.onLeave = r13;
      r9.register = r12;
      r9 = Reflect.apply(r11, r1, [r10, r9]);
      r8[5] = r9;
      r5.children = r8;
      r5 = Reflect.apply(r7, r1, [r6, r5]);
      return r5;
    }, env);
  }

  // F25402 · pickVendor
  function make25402(env) {
    return H.capture(function pickVendor(arg1) {
    }, env);
  }

  // F25403
  function make25403(env) {
    return H.capture(function fn25403(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      r15 = env;
      r11 = H.scope(env);
      r6 = arg1;
      r11[0] = r6;
      r3 = env.p;
      r13 = r3[9];
      r5 = r13.jsxs;
      r4 = r3[3];
      r4 = r4.default;
      r4 = r4.Fragment;
      r0 = 0;
      r7 = arg2;
      r1 = r7 > r0;
      r8 = null;
      if (r1) {
        r10 = r13.jsx;
        r7 = r3[4];
        r9 = r7.View;
        r7 = {style: null};
        r14 = r3[11];
        r16 = r14.separator;
        r14 = [];
        r14[0] = r16;
        r16 = {backgroundColor: null};
        r17 = r15[2];
        r17 = r17.border;
        r16.backgroundColor = r17;
        r14[1] = r16;
        r7.style = r14;
        r1 = void 0;
        r8 = Reflect.apply(r10, r1, [r9, r7]);
      }
      r7 = [];
      r7[0] = r8;
      r10 = r13.jsxs;
      r8 = r3[4];
      r9 = r8.Pressable;
      r8 = {style: null, onPress: null, disabled: null, accessibilityRole: "radio", accessibilityState: null, accessibilityLabel: null, children: null};
      r14 = make33152(r3);
      r8.style = r14;
      r11 = make33153(r11);
      r8.onPress = r11;
      r11 = r15[9];
      r8.disabled = r11;
      r11 = {selected: null};
      r14 = r15[4];
      r2 = r14 === r6;
      r11.selected = r2;
      r8.accessibilityState = r11;
      r18 = r15[1];
      r17 = globalThis;
      r11 = H.globalValue("HermesInternal");
      r11 = r11.concat;
      r19 = "localAgentChat.search.provider.";
      r11 = Reflect.apply(r11, r19, [r6]);
      r1 = void 0;
      r11 = Reflect.apply(r18, r1, [r11]);
      r8.accessibilityLabel = r11;
      r16 = r13.jsx;
      r11 = r3[8];
      r14 = r11.default;
      r11 = {style: null, children: null};
      r20 = r3[11];
      r21 = r20.vendorName;
      r20 = [];
      r20[0] = r21;
      r21 = {color: null};
      r15 = r15[2];
      r22 = r15.text;
      r21.color = r22;
      r20[1] = r21;
      r11.style = r20;
      r17 = H.globalValue("HermesInternal");
      r17 = r17.concat;
      r17 = Reflect.apply(r17, r19, [r6]);
      r17 = Reflect.apply(r18, r1, [r17]);
      r11.children = r17;
      r14 = Reflect.apply(r16, r1, [r14, r11]);
      r11 = [];
      r11[0] = r14;
      r12 = null;
      if (r2) {
        r14 = r13.jsx;
        r13 = r3[0];
        r3 = r3[1];
        r3 = r3[15];
        r3 = Reflect.apply(r13, r1, [r3]);
        r13 = r3.IconCheckOutline16;
        r3 = {size: 16, color: null};
        r15 = r15.accent;
        r3.color = r15;
        r12 = Reflect.apply(r14, r1, [r13, r3]);
      }
      r3 = {children: null};
      r11[1] = r12;
      r8.children = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r7[1] = r8;
      r3.children = r7;
      r3 = Reflect.apply(r5, r1, [r4, r3, r6]);
      return r3;
    }, env);
  }

  // F25404 · onPress
  function make25404(env) {
    return H.capture(function onPress() {
      const value = env[13];
      value();
      return void 0;
    }, env);
  }

  // F25405 · onPress
  function make25405(env) {
    return H.capture(function onPress() {
      const value = env[14];
      value();
      return void 0;
    }, env);
  }

  // F33148
  function make33148(env) {
    return H.capture(function fn33148() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make37105(scope));
    }, env);
  }

  // F33149 · save
  function make33149(env) {
    return H.capture(function save() {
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

  // F33150
  function make33150(env) {
    return H.capture(function fn33150() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make37106(scope));
    }, env);
  }

  // F33151 · remove
  function make33151(env) {
    return H.capture(function remove() {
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

  // F33152 · style
  function make33152(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = arg1;
      r2 = r1.pressed;
      r1 = r3[11];
      r4 = r1.vendorRow;
      r1 = [];
      r1[0] = r4;
      if (r2) {
        r4 = r3[0];
        r3 = r3[1];
        r3 = r3[14];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.localAgentStyles;
        r2 = r3.pressedDim;
      }
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F33153 · onPress
  function make33153(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env.p;
            r3 = r1[12];
            r2 = env;
            r2 = r2[0];
            if (typeof r3 === "function") { block = 32; continue; }
            r7 = "Trying to call a non-function";
            r3 = H.invalid(r7);
          case 32:
            r5 = r1[4];
            if (r2 === r5) { block = 129; continue; }
            r4 = r1[7];
            r3 = r4.trim;
            r3 = Reflect.apply(r3, r4, []);
            if (!r3) { block = 103; continue; }
            r3 = r4.trim;
            r4 = Reflect.apply(r3, r4, []);
            r3 = r1.p;
            r6 = r3[0];
            r3 = r3[1];
            r3 = r3[12];
            r0 = void 0;
            r3 = Reflect.apply(r6, r0, [r3]);
            r3 = r3.officialSearchBaseUrl;
            r3 = Reflect.apply(r3, r0, [r5]);
            if (!(r4 === r3)) { block = 118; continue; }
          case 103:
            r4 = r1[8];
            r3 = "";
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
          case 118:
            r1 = r1[5];
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, [r2]);
          case 129:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F37105 · ?anon_0_
  function make37105(env) {
    return H.capture(function fn37105() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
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
              if (r0 === r4) { block = 919; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = 4;
              r13 = true;
              r12 = env.p;
              r11 = r12.p;
              r10 = false;
              r9 = "localAgentChat.search.saveFailed";
              r8 = 5;
              if (r17 === r7) { block = 885; continue; }
            case 67:
              handler = 837;
              r2 = r4;
              r1[5] = r4;
              r17 = r1[4];
              if (r16 === r17) { block = 547; continue; }
              if (r5 === r17) { block = 517; continue; }
              if (r4 === r17) { block = 411; continue; }
              if (r7 === r17) { block = 302; continue; }
              if (r14 === r17) { block = 170; continue; }
              if (r3 === r5) { block = 161; continue; }
              if (!(r3 === r4)) { block = 310; continue; }
              r1[3] = r16;
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[10];
              r17 = Reflect.apply(r17, r15, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 161:
              handler = 837;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 170:
              handler = 837;
              if (r3 === r5) { block = 293; continue; }
              if (r3 === r4) { block = 253; continue; }
              r17 = r1[0];
              r18 = r1[1];
              r17[0] = r0;
              r18 = r18.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[12];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.setSearchActive;
              r17 = r17[0];
              r18 = Reflect.apply(r18, r15, [r17]);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 253:
              handler = 837;
              r1[3] = r16;
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[10];
              r17 = Reflect.apply(r17, r15, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 293:
              handler = 837;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 302:
              handler = 837;
              if (r3 === r5) { block = 402; continue; }
              if (r3 === r4) { block = 362; continue; }
            case 310:
              handler = 837;
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[0];
              r17 = Reflect.apply(r17, r15, []);
              r1[3] = r16;
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[10];
              r17 = Reflect.apply(r17, r15, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: true, done: true};
              return r17;
            case 362:
              handler = 837;
              r1[3] = r16;
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[10];
              r17 = Reflect.apply(r17, r15, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 402:
              handler = 837;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 411:
              handler = 837;
              r19 = r1[1];
              r1[3] = r5;
              r17 = r19.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[13];
              r17 = Reflect.apply(r18, r15, [r17]);
              r18 = r17.showToast;
              r17 = {text: null, tone: "warn"};
              r19 = r19.p;
              r19 = r19[1];
              r19 = Reflect.apply(r19, r15, [r9]);
              r17.text = r19;
              r17 = Reflect.apply(r18, r15, [r17]);
              r1[3] = r16;
              r17 = r1[1];
              r17 = r17.p;
              r17 = r17[10];
              r17 = Reflect.apply(r17, r15, [r10]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: false, done: true};
              return r17;
            case 517:
              handler = 837;
              r18 = r1[1];
              r17 = r1[2];
              r6 = r17;
              r1[3] = r16;
              r18 = r18.p;
              r18 = r18[10];
              r18 = Reflect.apply(r18, r15, [r10]);
              throw r17;
            case 547:
              handler = 837;
              if (r3 === r5) { block = 828; continue; }
              if (r3 === r4) { block = 809; continue; }
              r1[1] = r12;
              r17 = H.scope(null);
              r1[0] = r17;
              r17[0] = r15;
              r17 = r11[11];
              if (!r17) { block = 790; continue; }
              r17 = r11[9];
              if (r17) { block = 790; continue; }
              r17 = r11[10];
              r17 = Reflect.apply(r17, r15, [r13]);
              r1[3] = r4;
              r17 = r11[3];
              r18 = r12.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[12];
              r18 = Reflect.apply(r19, r15, [r18]);
              if (r17) { block = 712; continue; }
              r20 = r18.addSearchChannel;
              r19 = {vendor: null, apiKey: null, baseUrl: null};
              r21 = r11[4];
              r19.vendor = r21;
              r21 = r11[6];
              r19.apiKey = r21;
              r21 = r11[7];
              r19.baseUrl = r21;
              r20 = Reflect.apply(r20, r15, [r19]);
              r1[4] = r14;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 712:
              handler = 837;
              r19 = r18.updateSearchChannel;
              r18 = r17.id;
              r17 = {vendor: null, apiKey: null, baseUrl: null};
              r20 = r11[4];
              r17.vendor = r20;
              r20 = r11[6];
              r17.apiKey = r20;
              r20 = r11[7];
              r17.baseUrl = r20;
              r18 = Reflect.apply(r19, r15, [r18, r17]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 790:
              handler = 837;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: false, done: true};
              return r17;
            case 809:
              handler = 837;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 828:
              handler = 837;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 837:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[2] = r17;
              r17 = r1[3];
              if (r16 === r17) { block = 876; continue; }
              if (r5 === r17) { block = 867; continue; }
              r1[4] = r4;
              block = 67; continue;
            case 867:
              handler = -1;
              r1[4] = r5;
              block = 67; continue;
            case 876:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 885:
              handler = -1;
              if (r3 === r5) { block = 917; continue; }
              if (r3 === r4) { block = 905; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 905:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 917:
              handler = -1;
              throw r0;
            case 919:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37106 · ?anon_0_
  function make37106(env) {
    return H.capture(function fn37106() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 601; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = true;
              r13 = void 0;
              r12 = env.p;
              r11 = r12.p;
              r10 = false;
              r9 = "localAgentChat.search.saveFailed";
              r8 = "localAgentChat.search.removed";
              if (r16 === r7) { block = 567; continue; }
            case 65:
              handler = 519;
              r2 = r4;
              r1[4] = r4;
              r16 = r1[1];
              if (r15 === r16) { block = 366; continue; }
              if (r5 === r16) { block = 336; continue; }
              if (r4 === r16) { block = 230; continue; }
              if (r3 === r5) { block = 221; continue; }
              if (r3 === r4) { block = 181; continue; }
              r16 = r1[0];
              r17 = r16.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[13];
              r17 = Reflect.apply(r18, r13, [r17]);
              r18 = r17.showToast;
              r17 = {text: null, tone: "success"};
              r16 = r16.p;
              r19 = r16[1];
              r19 = Reflect.apply(r19, r13, [r8]);
              r17.text = r19;
              r17 = Reflect.apply(r18, r13, [r17]);
              r16 = r16[0];
              r16 = Reflect.apply(r16, r13, []);
              r1[3] = r5;
              block = 296; continue;
            case 181:
              handler = 519;
              r1[3] = r15;
              r16 = r1[0];
              r16 = r16.p;
              r16 = r16[10];
              r16 = Reflect.apply(r16, r13, [r10]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 221:
              handler = 519;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 230:
              handler = 519;
              r18 = r1[0];
              r1[3] = r5;
              r16 = r18.p.p;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[13];
              r16 = Reflect.apply(r17, r13, [r16]);
              r17 = r16.showToast;
              r16 = {text: null, tone: "warn"};
              r18 = r18.p;
              r18 = r18[1];
              r18 = Reflect.apply(r18, r13, [r9]);
              r16.text = r18;
              r16 = Reflect.apply(r17, r13, [r16]);
            case 296:
              handler = 519;
              r1[3] = r15;
              r16 = r1[0];
              r16 = r16.p;
              r16 = r16[10];
              r16 = Reflect.apply(r16, r13, [r10]);
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 336:
              handler = 519;
              r17 = r1[0];
              r16 = r1[2];
              r6 = r16;
              r1[3] = r15;
              r17 = r17.p;
              r17 = r17[10];
              r17 = Reflect.apply(r17, r13, [r10]);
              throw r16;
            case 366:
              handler = 519;
              if (r3 === r5) { block = 510; continue; }
              if (r3 === r4) { block = 491; continue; }
              r1[0] = r12;
              r16 = r11[3];
              if (!r16) { block = 472; continue; }
              r17 = r11[9];
              if (r17) { block = 472; continue; }
              r17 = r11[10];
              r17 = Reflect.apply(r17, r13, [r14]);
              r1[3] = r4;
              r17 = r12.p.p;
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[12];
              r17 = Reflect.apply(r18, r13, [r17]);
              r17 = r17.removeSearchChannel;
              r16 = r16.id;
              r17 = Reflect.apply(r17, r13, [r16]);
              r1[1] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 472:
              handler = 519;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 491:
              handler = 519;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 510:
              handler = 519;
              r2 = r7;
              r1[4] = r7;
              throw r0;
            case 519:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[2] = r16;
              r16 = r1[3];
              if (r15 === r16) { block = 558; continue; }
              if (r5 === r16) { block = 549; continue; }
              r1[1] = r4;
              block = 65; continue;
            case 549:
              handler = -1;
              r1[1] = r5;
              block = 65; continue;
            case 558:
              handler = -1;
              r2 = r7;
              r1[4] = r7;
              throw r6;
            case 567:
              handler = -1;
              if (r3 === r5) { block = 599; continue; }
              if (r3 === r4) { block = 587; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 587:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 599:
              handler = -1;
              throw r0;
            case 601:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2090(void 0);
};
