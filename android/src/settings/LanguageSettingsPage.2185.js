// Metro 2185 · LanguageSettingsPage
module.exports = function(H) {
  // F2186
  function make2186(env) {
    return H.capture(function module2185(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make15383(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15382(scope);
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
      const value8 = dependencies[4];
      const imported6 = metroRequire(value8);
      scope[4] = imported6;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value9 = {card: null, row: null, rowMain: null, rowTitle: null, rowSummary: null, tick: null};
      const value10 = {width: "100%", borderRadius: 16, borderCurve: "continuous", overflow: "hidden"};
      value9.card = value10;
      const value11 = {flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 16, paddingVertical: 14};
      value9.row = value11;
      const value12 = {flex: 1, minWidth: 0, gap: 2};
      value9.rowMain = value12;
      const value13 = {fontSize: 15, fontWeight: "600"};
      value9.rowTitle = value13;
      const value14 = {fontSize: 12.5, lineHeight: 18};
      value9.rowSummary = value14;
      const value15 = {width: 22, height: 22, borderRadius: 11, borderWidth: 1, alignItems: "center", justifyContent: "center"};
      value9.tick = value15;
      const value16 = Reflect.apply(get_create, get_StyleSheet, [value9]);
      scope[6] = value16;
      return void 0;
    }, env);
  }

  // F15382 · LanguageSettingsPage
  function make15382(env) {
    return H.capture(function LanguageSettingsPage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = H.scope(env);
            r12 = r4[0];
            r6 = r4[1];
            r5 = r6[5];
            r2 = void 0;
            r5 = Reflect.apply(r12, r2, [r5]);
            r5 = r5.c;
            r0 = 20;
            r5 = Reflect.apply(r5, r2, [r0]);
            r7 = r6[6];
            r7 = Reflect.apply(r12, r2, [r7]);
            r7 = r7.useT;
            r7 = Reflect.apply(r7, r2, []);
            r8 = r6[6];
            r8 = Reflect.apply(r12, r2, [r8]);
            r8 = r8.useLanguage;
            r11 = Reflect.apply(r8, r2, []);
            r8 = r6[6];
            r8 = Reflect.apply(r12, r2, [r8]);
            r8 = r8.useLanguagePreference;
            r9 = Reflect.apply(r8, r2, []);
            r3[0] = r9;
            r8 = r6[7];
            r8 = Reflect.apply(r12, r2, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r2, []);
            r10 = r8.colors;
            r3[1] = r10;
            r8 = r5[0];
            if (!(r8 === r11)) { block = 150; continue; }
            r8 = r5[1];
            if (!(r8 === r7)) { block = 150; continue; }
            r8 = r5[2];
            block = 347; continue;
          case 150:
            r13 = r6[8];
            r13 = Reflect.apply(r12, r2, [r13]);
            r13 = r13.availableLanguages;
            r14 = Reflect.apply(r13, r2, []);
            r13 = r5[3];
            if (!(r13 === r7)) { block = 183; continue; }
            r15 = r5[4];
            block = 209; continue;
          case 183:
            r13 = "settings.language.system";
            r13 = Reflect.apply(r7, r2, [r13]);
            r0 = 3;
            r5[r0] = r7;
            r0 = 4;
            r5[r0] = r13;
            r15 = r13;
          case 209:
            r6 = r6[8];
            r6 = Reflect.apply(r12, r2, [r6]);
            r6 = r6.LANGUAGE_LABELS;
            r13 = r6[r11];
            r6 = r5[5];
            if (!(r6 === r15)) { block = 250; continue; }
            r6 = r5[6];
            if (!(r6 === r13)) { block = 250; continue; }
            r12 = r5[7];
            block = 292; continue;
          case 250:
            r6 = {value: "system", title: null, summary: null};
            r6.title = r15;
            r6.summary = r13;
            r0 = 5;
            r5[r0] = r15;
            r0 = 6;
            r5[r0] = r13;
            r0 = 7;
            r5[r0] = r6;
            r12 = r6;
          case 292:
            r6 = [];
            r6[0] = r12;
            r13 = r14.map;
            r12 = r4[5];
            r17 = Reflect.apply(r13, r14, [r12]);
            r0 = 1;
            r18 = r6;
            r16 = r0;
            r1 = H.append(r18, r17, r16);
            r1 = 0;
            r5[r1] = r11;
            r5[r0] = r7;
            r0 = 2;
            r5[r0] = r6;
            r8 = r6;
          case 347:
            r7 = r5[8];
            r6 = r10.cardBg;
            if (!(r7 === r6)) { block = 366; continue; }
            r7 = r5[9];
            block = 424; continue;
          case 366:
            r6 = r4[6];
            r11 = r6.card;
            r6 = [];
            r6[0] = r11;
            r11 = {backgroundColor: null};
            r12 = r10.cardBg;
            r11.backgroundColor = r12;
            r6[1] = r11;
            r11 = r10.cardBg;
            r0 = 8;
            r5[r0] = r11;
            r0 = 9;
            r5[r0] = r6;
            r7 = r6;
          case 424:
            r11 = r5[10];
            r6 = r10.border;
            if (!(r11 === r6)) { block = 498; continue; }
            r11 = r5[11];
            r6 = r10.primary;
            if (!(r11 === r6)) { block = 498; continue; }
            r11 = r5[12];
            r6 = r10.text;
            if (!(r11 === r6)) { block = 498; continue; }
            r11 = r5[13];
            r6 = r10.textSecondary;
            if (!(r11 === r6)) { block = 498; continue; }
            r6 = r5[14];
            if (!(r6 === r9)) { block = 498; continue; }
            r6 = r5[15];
            if (!(r6 === r8)) { block = 498; continue; }
            r6 = r5[16];
            block = 585; continue;
          case 498:
            r11 = r8.map;
            r3 = make25955(r3);
            r3 = Reflect.apply(r11, r8, [r3]);
            r11 = r10.border;
            r0 = 10;
            r5[r0] = r11;
            r11 = r10.primary;
            r0 = 11;
            r5[r0] = r11;
            r11 = r10.text;
            r0 = 12;
            r5[r0] = r11;
            r10 = r10.textSecondary;
            r0 = 13;
            r5[r0] = r10;
            r0 = 14;
            r5[r0] = r9;
            r0 = 15;
            r5[r0] = r8;
            r0 = 16;
            r5[r0] = r3;
            r6 = r3;
          case 585:
            r3 = r5[17];
            if (!(r3 === r7)) { block = 607; continue; }
            r3 = r5[18];
            if (!(r3 === r6)) { block = 607; continue; }
            r3 = r5[19];
            block = 669; continue;
          case 607:
            r8 = r4[4];
            r9 = r8.jsx;
            r4 = r4[2];
            r8 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r7;
            r4.children = r6;
            r4 = Reflect.apply(r9, r2, [r8, r4]);
            r0 = 17;
            r5[r0] = r7;
            r0 = 18;
            r5[r0] = r6;
            r0 = 19;
            r5[r0] = r4;
            r3 = r4;
          case 669:
            return r3;
        }
      }
    }, env);
  }

  // F15383 · _temp
  function make15383(env) {
    return H.capture(function _temp(arg1) {
      const value = {value: null, title: null};
      value.value = arg1;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[8];
      const value5 = value2(value4);
      const get_LANGUAGE_LABELS = value5.LANGUAGE_LABELS;
      const value6 = get_LANGUAGE_LABELS[arg1];
      value.title = value6;
      return value;
    }, env);
  }

  // F25955
  function make25955(env) {
    return H.capture(function fn25955(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
      r15 = env;
      r12 = env.p;
      r7 = H.scope(r12);
      r3 = arg1;
      r7[0] = r3;
      r16 = r15[0];
      r14 = r3.value;
      r13 = r12[4];
      r6 = r13.jsxs;
      r9 = r12[2];
      r5 = r9.TouchableOpacity;
      r4 = {onPress: null, style: null, activeOpacity: 0.7, accessibilityRole: "radio", accessibilityState: null, accessibilityLabel: null, children: null};
      r7 = make33470(r7);
      r4.onPress = r7;
      r8 = r12[6];
      r10 = r8.row;
      r7 = [];
      r7[0] = r10;
      r0 = 0;
      r10 = arg2;
      r1 = r10 > r0;
      r10 = null;
      if (r1) {
        r17 = {borderTopWidth: null, borderTopColor: null};
        r18 = r9.StyleSheet;
        r18 = r18.hairlineWidth;
        r17.borderTopWidth = r18;
        r18 = r15[1];
        r18 = r18.border;
        r17.borderTopColor = r18;
        r10 = r17;
      }
      r2 = r16 === r14;
      r7[1] = r10;
      r4.style = r7;
      r7 = {selected: null};
      r7.selected = r2;
      r4.accessibilityState = r7;
      r7 = r3.summary;
      r18 = r3.title;
      if (!(r7)) {
        r7 = r18;
      } else {
        r17 = r3.summary;
        r10 = globalThis;
        r10 = H.globalValue("HermesInternal");
        r16 = r10.concat;
        r14 = " · ";
        r10 = "";
        r7 = Reflect.apply(r16, r10, [r18, r14, r17]);
      }
      r4.accessibilityLabel = r7;
      r14 = r13.jsxs;
      r10 = r9.View;
      r7 = {style: null, children: null};
      r16 = r8.rowMain;
      r7.style = r16;
      r19 = r13.jsx;
      r18 = r12[3];
      r17 = r18.default;
      r16 = {style: null, numberOfLines: 1, children: null};
      r21 = r8.rowTitle;
      r20 = [];
      r20[0] = r21;
      r21 = {color: null};
      r15 = r15[1];
      r22 = r15.text;
      r21.color = r22;
      r20[1] = r21;
      r16.style = r20;
      r20 = r3.title;
      r16.children = r20;
      r1 = void 0;
      r17 = Reflect.apply(r19, r1, [r17, r16]);
      r16 = [];
      r16[0] = r17;
      r19 = r3.summary;
      r17 = null;
      if (r19) {
        r20 = r13.jsx;
        r19 = r18.default;
        r18 = {style: null, numberOfLines: 1, children: null};
        r22 = r8.rowSummary;
        r21 = [];
        r21[0] = r22;
        r22 = {color: null};
        r23 = r15.textSecondary;
        r22.color = r23;
        r21[1] = r22;
        r18.style = r21;
        r21 = r3.summary;
        r18.children = r21;
        r17 = Reflect.apply(r20, r1, [r19, r18]);
      }
      r16[1] = r17;
      r7.children = r16;
      r10 = Reflect.apply(r14, r1, [r10, r7]);
      r7 = [];
      r7[0] = r10;
      r10 = r13.jsx;
      r9 = r9.View;
      r8 = r8.tick;
      r14 = [];
      r14[0] = r8;
      if (!(r2)) {
        r17 = r15.border;
      } else {
        r17 = r15.primary;
      }
      r8 = {style: null, children: null};
      r16 = {borderColor: null};
      r16.borderColor = r17;
      r14[1] = r16;
      r8.style = r14;
      r11 = null;
      if (r2) {
        r14 = r13.jsx;
        r13 = r12[0];
        r12 = r12[1];
        r12 = r12[10];
        r12 = Reflect.apply(r13, r1, [r12]);
        r13 = r12.IconCheckOutline16;
        r12 = {size: 14, color: null};
        r15 = r15.primary;
        r12.color = r15;
        r11 = Reflect.apply(r14, r1, [r13, r12]);
      }
      r8.children = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r7[1] = r8;
      r4.children = r7;
      r3 = r3.value;
      r3 = Reflect.apply(r6, r1, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F33470 · onPress
  function make33470(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_setLanguagePreference = value4.setLanguagePreference;
      const value5 = env[0];
      const get_value = value5.value;
      get_setLanguagePreference(get_value);
      return void 0;
    }, env);
  }

  return make2186(void 0);
};
