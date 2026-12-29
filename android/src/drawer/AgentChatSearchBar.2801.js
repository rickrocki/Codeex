// Metro 2801 · AgentChatSearchBar
module.exports = function(H) {
  // F2802
  function make2802(env) {
    return H.capture(function module2801(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AgentChatSearchBar = make18355(scope);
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
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value12 = {bar: null, input: null, clear: null};
      const value13 = {height: 38, flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 10, borderRadius: 10, borderCurve: "continuous"};
      value12.bar = value13;
      const value14 = {flex: 1, minWidth: 0, padding: 0, fontSize: 14, lineHeight: 18};
      value12.input = value14;
      const value15 = {width: 20, height: 20, alignItems: "center", justifyContent: "center", borderRadius: 10};
      value12.clear = value15;
      const value16 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      scope[6] = value16;
      return void 0;
    }, env);
  }

  // F18355 · AgentChatSearchBar
  function make18355(env) {
    return H.capture(function AgentChatSearchBar(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r19 = H.scope(null);
            r2 = arg1;
            r17 = r3[0];
            r16 = r3[1];
            r4 = r16[6];
            r1 = void 0;
            r4 = Reflect.apply(r17, r1, [r4]);
            r4 = r4.c;
            r0 = 28;
            r4 = Reflect.apply(r4, r1, [r0]);
            r9 = r2.value;
            r11 = r2.onChange;
            r19[0] = r11;
            r12 = r2.colors;
            r15 = r2.autoFocus;
            r2 = r16[7];
            r2 = Reflect.apply(r17, r1, [r2]);
            r2 = r2.useT;
            r10 = Reflect.apply(r2, r1, []);
            r5 = r4[0];
            r2 = r12.surface;
            if (!(r5 === r2)) { block = 107; continue; }
            r8 = r4[1];
            block = 165; continue;
          case 107:
            r2 = r3[6];
            r5 = r2.bar;
            r2 = [];
            r2[0] = r5;
            r5 = {backgroundColor: null};
            r6 = r12.surface;
            r5.backgroundColor = r6;
            r2[1] = r5;
            r5 = r12.surface;
            r0 = 0;
            r4[r0] = r5;
            r0 = 1;
            r4[r0] = r2;
            r8 = r2;
          case 165:
            r5 = r4[2];
            r2 = r12.textMuted;
            if (!(r5 === r2)) { block = 184; continue; }
            r7 = r4[3];
            block = 255; continue;
          case 184:
            r2 = r3[5];
            r6 = r2.jsx;
            r2 = r16[8];
            r2 = Reflect.apply(r17, r1, [r2]);
            r5 = r2.IconSearchOutline14;
            r2 = {size: 14, color: null};
            r13 = r12.textMuted;
            r2.color = r13;
            r2 = Reflect.apply(r6, r1, [r5, r2]);
            r5 = r12.textMuted;
            r0 = 2;
            r4[r0] = r5;
            r0 = 3;
            r4[r0] = r2;
            r7 = r2;
          case 255:
            r5 = r4[4];
            r2 = r12.text;
            if (!(r5 === r2)) { block = 274; continue; }
            r14 = r4[5];
            block = 333; continue;
          case 274:
            r2 = r3[6];
            r5 = r2.input;
            r2 = [];
            r2[0] = r5;
            r5 = {color: null};
            r6 = r12.text;
            r5.color = r6;
            r2[1] = r5;
            r5 = r12.text;
            r0 = 4;
            r4[r0] = r5;
            r0 = 5;
            r4[r0] = r2;
            r14 = r2;
          case 333:
            r2 = r4[6];
            if (!(r2 === r10)) { block = 347; continue; }
            r13 = r4[7];
            block = 373; continue;
          case 347:
            r2 = "localAgentChat.drawer.searchChats";
            r2 = Reflect.apply(r10, r1, [r2]);
            r0 = 6;
            r4[r0] = r10;
            r0 = 7;
            r4[r0] = r2;
            r13 = r2;
          case 373:
            r21 = r12.placeholder;
            r2 = r4[8];
            if (!(r2 === r10)) { block = 392; continue; }
            r5 = r4[9];
            block = 418; continue;
          case 392:
            r2 = "localAgentChat.drawer.searchChats";
            r2 = Reflect.apply(r10, r1, [r2]);
            r0 = 8;
            r4[r0] = r10;
            r0 = 9;
            r4[r0] = r2;
            r5 = r2;
          case 418:
            r2 = r4[10];
            if (!(r2 === r15)) { block = 488; continue; }
            r6 = r4[11];
            r2 = r12.placeholder;
            if (!(r6 === r2)) { block = 488; continue; }
            r2 = r4[12];
            if (!(r2 === r11)) { block = 488; continue; }
            r2 = r4[13];
            if (!(r2 === r14)) { block = 488; continue; }
            r2 = r4[14];
            if (!(r2 === r13)) { block = 488; continue; }
            r2 = r4[15];
            if (!(r2 === r5)) { block = 488; continue; }
            r2 = r4[16];
            if (!(r2 === r9)) { block = 488; continue; }
            r6 = r4[17];
            block = 614; continue;
          case 488:
            r2 = r3[5];
            r20 = r2.jsx;
            r2 = r3[3];
            r18 = r2.default;
            r2 = {style: null, value: null, onChangeText: null, autoFocus: null, placeholder: null, placeholderTextColor: null, returnKeyType: "search", autoCorrect: false, autoCapitalize: "none", clearButtonMode: "never", accessibilityLabel: null};
            r2.style = r14;
            r2.value = r9;
            r2.onChangeText = r11;
            r2.autoFocus = r15;
            r2.placeholder = r13;
            r2.placeholderTextColor = r21;
            r2.accessibilityLabel = r5;
            r2 = Reflect.apply(r20, r1, [r18, r2]);
            r0 = 10;
            r4[r0] = r15;
            r15 = r12.placeholder;
            r0 = 11;
            r4[r0] = r15;
            r0 = 12;
            r4[r0] = r11;
            r0 = 13;
            r4[r0] = r14;
            r0 = 14;
            r4[r0] = r13;
            r0 = 15;
            r4[r0] = r5;
            r0 = 16;
            r4[r0] = r9;
            r0 = 17;
            r4[r0] = r2;
            r6 = r2;
          case 614:
            r5 = r4[18];
            r2 = r12.textMuted;
            if (!(r5 === r2)) { block = 660; continue; }
            r2 = r4[19];
            if (!(r2 === r11)) { block = 660; continue; }
            r2 = r4[20];
            if (!(r2 === r10)) { block = 660; continue; }
            r2 = r4[21];
            if (!(r2 === r9)) { block = 660; continue; }
            r5 = r4[22];
            block = 827; continue;
          case 660:
            r2 = null;
            if (!r9) { block = 784; continue; }
            r18 = r3[5];
            r15 = r18.jsx;
            r13 = r3[4];
            r14 = r13.default;
            r13 = {style: null, hitSlop: 8, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r20 = r3[6];
            r20 = r20.clear;
            r13.style = r20;
            r19 = make29097(r19);
            r13.onPress = r19;
            r19 = "drawer.agent.clearSearch";
            r19 = Reflect.apply(r10, r1, [r19]);
            r13.accessibilityLabel = r19;
            r18 = r18.jsx;
            r16 = r16[8];
            r16 = Reflect.apply(r17, r1, [r16]);
            r17 = r16.IconCloseOutline16;
            r16 = {size: 13, color: null};
            r19 = r12.textMuted;
            r16.color = r19;
            r16 = Reflect.apply(r18, r1, [r17, r16]);
            r13.children = r16;
            r2 = Reflect.apply(r15, r1, [r14, r13]);
          case 784:
            r12 = r12.textMuted;
            r0 = 18;
            r4[r0] = r12;
            r0 = 19;
            r4[r0] = r11;
            r0 = 20;
            r4[r0] = r10;
            r0 = 21;
            r4[r0] = r9;
            r0 = 22;
            r4[r0] = r2;
            r5 = r2;
          case 827:
            r2 = r4[23];
            if (!(r2 === r8)) { block = 865; continue; }
            r2 = r4[24];
            if (!(r2 === r7)) { block = 865; continue; }
            r2 = r4[25];
            if (!(r2 === r6)) { block = 865; continue; }
            r2 = r4[26];
            if (!(r2 === r5)) { block = 865; continue; }
            r2 = r4[27];
            block = 957; continue;
          case 865:
            r9 = r3[5];
            r10 = r9.jsxs;
            r3 = r3[2];
            r9 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r8;
            r11 = [];
            r11[0] = r7;
            r11[1] = r6;
            r11[2] = r5;
            r3.children = r11;
            r3 = Reflect.apply(r10, r1, [r9, r3]);
            r0 = 23;
            r4[r0] = r8;
            r0 = 24;
            r4[r0] = r7;
            r0 = 25;
            r4[r0] = r6;
            r0 = 26;
            r4[r0] = r5;
            r0 = 27;
            r4[r0] = r3;
            r2 = r3;
          case 957:
            return r2;
        }
      }
    }, env);
  }

  // F29097 · onPress
  function make29097(env) {
    return H.capture(function onPress() {
      const value = env[0];
      return value("");
    }, env);
  }

  return make2802(void 0);
};
