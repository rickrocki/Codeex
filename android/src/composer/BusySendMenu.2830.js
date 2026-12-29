// Metro 2830 · BusySendMenu
module.exports = function(H) {
  // F2831
  function make2831(env) {
    return H.capture(function module2830(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make18453(scope);
      scope[6] = make18454(scope);
      scope[7] = make18455(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18452(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value8;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      scope[4] = imported6;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {busySendMenu: null, busySendOption: null, busySendOptionDisabled: null, busySendText: null, busySendDigit: null};
      const value11 = {position: "absolute", right: 8, bottom: 48, minWidth: 132, borderRadius: 10, padding: 4, zIndex: 25, elevation: 20, shadowColor: null, shadowOpacity: 0.3, shadowRadius: 14, shadowOffset: null};
      const value12 = dependencies[10];
      const imported7 = metroRequire(value12);
      const get_ink = imported7.ink;
      const get_shadow = get_ink.shadow;
      value11.shadowColor = get_shadow;
      const value13 = {width: 0, height: 6};
      value11.shadowOffset = value13;
      value10.busySendMenu = value11;
      const value14 = {minHeight: 36, justifyContent: "center", paddingHorizontal: 12, borderRadius: 7};
      value10.busySendOption = value14;
      const value15 = {opacity: 0.45};
      value10.busySendOptionDisabled = value15;
      const value16 = {fontSize: 14, fontWeight: "600"};
      value10.busySendText = value16;
      const value17 = {fontSize: 12, fontWeight: "700", opacity: 0.5};
      value10.busySendDigit = value17;
      const value18 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[8] = value18;
      return void 0;
    }, env);
  }

  // F18452 · BusySendMenu
  function make18452(env) {
    return H.capture(function BusySendMenu(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r14 = env;
            r24 = H.scope(null);
            r5 = arg1;
            r13 = r14[0];
            r6 = r14[1];
            r7 = r6[5];
            r1 = void 0;
            r7 = Reflect.apply(r13, r1, [r7]);
            r7 = r7.c;
            r0 = 28;
            r7 = Reflect.apply(r7, r1, [r0]);
            r8 = r5.visible;
            r20 = r5.choice;
            r18 = r5.sending;
            r19 = r5.onChoose;
            r24[0] = r19;
            r17 = r5.onStop;
            r11 = r5.modes;
            r5 = r6[6];
            r5 = Reflect.apply(r13, r1, [r5]);
            r5 = r5.useT;
            r16 = Reflect.apply(r5, r1, []);
            r5 = r6[7];
            r5 = Reflect.apply(r13, r1, [r5]);
            r5 = r5.useTheme;
            r5 = Reflect.apply(r5, r1, []);
            r15 = r5.colors;
            r5 = null;
            r2 = r11 == r5;
            r10 = void 0;
            if (r2) { block = 141; continue; }
            r10 = r11.queue;
          case 141:
            r2 = r11 == r5;
            r9 = void 0;
            if (r2) { block = 156; continue; }
            r9 = r11.steer;
          case 156:
            r12 = r7[0];
            r11 = r15.menuBg;
            if (!(r12 === r11)) { block = 176; continue; }
            r12 = r7[1];
            block = 236; continue;
          case 176:
            r11 = r14[8];
            r21 = r11.busySendMenu;
            r11 = [];
            r11[0] = r21;
            r21 = {backgroundColor: null};
            r22 = r15.menuBg;
            r21.backgroundColor = r22;
            r11[1] = r21;
            r21 = r15.menuBg;
            r0 = 0;
            r7[r0] = r21;
            r0 = 1;
            r7[r0] = r11;
            r12 = r11;
          case 236:
            r2 = false;
            r3 = r10 !== r2;
            r10 = r7[2];
            if (!(r10 === r20)) { block = 318; continue; }
            r10 = r7[3];
            if (!(r10 === r19)) { block = 318; continue; }
            r10 = r7[4];
            if (!(r10 === r3)) { block = 318; continue; }
            r10 = r7[5];
            if (!(r10 === r18)) { block = 318; continue; }
            r10 = r7[6];
            if (!(r10 === r16)) { block = 318; continue; }
            r11 = r7[7];
            r10 = r15.innerBlockBg;
            if (!(r11 === r10)) { block = 318; continue; }
            r11 = r7[8];
            r10 = r15.text;
            if (!(r11 === r10)) { block = 318; continue; }
            r11 = r7[9];
            block = 687; continue;
          case 318:
            r10 = null;
            if (!r3) { block = 617; continue; }
            r30 = r14[4];
            r23 = r30.jsx;
            r21 = r14[2];
            r22 = r21.default;
            r32 = r14[8];
            r21 = r32.busySendOption;
            r25 = [];
            r25[0] = r21;
            r21 = null;
            if (!r18) { block = 373; continue; }
            r21 = r32.busySendOptionDisabled;
          case 373:
            r25[1] = r21;
            r0 = 0;
            r4 = r20 === r0;
            r26 = null;
            if (!r4) { block = 407; continue; }
            r21 = {backgroundColor: null};
            r27 = r15.innerBlockBg;
            r21.backgroundColor = r27;
            r26 = r21;
          case 407:
            r21 = {haptic: false, style: null, disabled: null, onPressIn: null, onPress: null, accessibilityLabel: null, accessibilityState: null, children: null};
            r25[2] = r26;
            r21.style = r25;
            r21.disabled = r18;
            r25 = r14[7];
            r21.onPressIn = r25;
            r25 = make29244(r24);
            r21.onPress = r25;
            r29 = "chat.composer.queued";
            r25 = Reflect.apply(r16, r1, [r29]);
            r21.accessibilityLabel = r25;
            r25 = {selected: null, disabled: null};
            r25.selected = r4;
            r25.disabled = r18;
            r21.accessibilityState = r25;
            r27 = r30.jsxs;
            r28 = r14[3];
            r26 = r28.default;
            r25 = {style: null, children: null};
            r33 = r32.busySendText;
            r31 = [];
            r31[0] = r33;
            r33 = {color: null};
            r34 = r15.text;
            r33.color = r34;
            r31[1] = r33;
            r25.style = r31;
            r31 = r30.jsx;
            r30 = r28.default;
            r28 = {style: null, children: "1"};
            r32 = r32.busySendDigit;
            r28.style = r32;
            r30 = Reflect.apply(r31, r1, [r30, r28]);
            r28 = [];
            r28[0] = r30;
            r30 = "  ";
            r28[1] = r30;
            r29 = Reflect.apply(r16, r1, [r29]);
            r28[2] = r29;
            r25.children = r28;
            r25 = Reflect.apply(r27, r1, [r26, r25]);
            r21.children = r25;
            r10 = Reflect.apply(r23, r1, [r22, r21]);
          case 617:
            r0 = 2;
            r7[r0] = r20;
            r0 = 3;
            r7[r0] = r19;
            r0 = 4;
            r7[r0] = r3;
            r0 = 5;
            r7[r0] = r18;
            r0 = 6;
            r7[r0] = r16;
            r21 = r15.innerBlockBg;
            r0 = 7;
            r7[r0] = r21;
            r21 = r15.text;
            r0 = 8;
            r7[r0] = r21;
            r0 = 9;
            r7[r0] = r10;
            r11 = r10;
          case 687:
            r2 = r9 !== r2;
            r9 = r7[10];
            if (!(r9 === r20)) { block = 767; continue; }
            r9 = r7[11];
            if (!(r9 === r19)) { block = 767; continue; }
            r9 = r7[12];
            if (!(r9 === r18)) { block = 767; continue; }
            r9 = r7[13];
            if (!(r9 === r2)) { block = 767; continue; }
            r9 = r7[14];
            if (!(r9 === r16)) { block = 767; continue; }
            r10 = r7[15];
            r9 = r15.innerBlockBg;
            if (!(r10 === r9)) { block = 767; continue; }
            r10 = r7[16];
            r9 = r15.text;
            if (!(r10 === r9)) { block = 767; continue; }
            r10 = r7[17];
            block = 1137; continue;
          case 767:
            r9 = null;
            if (!r2) { block = 1067; continue; }
            r29 = r14[4];
            r23 = r29.jsx;
            r21 = r14[2];
            r22 = r21.default;
            r31 = r14[8];
            r21 = r31.busySendOption;
            r25 = [];
            r25[0] = r21;
            r21 = null;
            if (!r18) { block = 822; continue; }
            r21 = r31.busySendOptionDisabled;
          case 822:
            r25[1] = r21;
            r0 = 1;
            r3 = r20 === r0;
            r26 = null;
            if (!r3) { block = 857; continue; }
            r21 = {backgroundColor: null};
            r27 = r15.innerBlockBg;
            r21.backgroundColor = r27;
            r26 = r21;
          case 857:
            r21 = {haptic: false, style: null, disabled: null, onPressIn: null, onPress: null, accessibilityLabel: null, accessibilityState: null, children: null};
            r25[2] = r26;
            r21.style = r25;
            r21.disabled = r18;
            r25 = r14[6];
            r21.onPressIn = r25;
            r24 = make29245(r24);
            r21.onPress = r24;
            r28 = "chat.composer.steer";
            r24 = Reflect.apply(r16, r1, [r28]);
            r21.accessibilityLabel = r24;
            r24 = {selected: null, disabled: null};
            r24.selected = r3;
            r24.disabled = r18;
            r21.accessibilityState = r24;
            r26 = r29.jsxs;
            r27 = r14[3];
            r25 = r27.default;
            r24 = {style: null, children: null};
            r32 = r31.busySendText;
            r30 = [];
            r30[0] = r32;
            r32 = {color: null};
            r33 = r15.text;
            r32.color = r33;
            r30[1] = r32;
            r24.style = r30;
            r30 = r29.jsx;
            r29 = r27.default;
            r27 = {style: null, children: "2"};
            r31 = r31.busySendDigit;
            r27.style = r31;
            r29 = Reflect.apply(r30, r1, [r29, r27]);
            r27 = [];
            r27[0] = r29;
            r29 = "  ";
            r27[1] = r29;
            r28 = Reflect.apply(r16, r1, [r28]);
            r27[2] = r28;
            r24.children = r27;
            r24 = Reflect.apply(r26, r1, [r25, r24]);
            r21.children = r24;
            r9 = Reflect.apply(r23, r1, [r22, r21]);
          case 1067:
            r0 = 10;
            r7[r0] = r20;
            r0 = 11;
            r7[r0] = r19;
            r0 = 12;
            r7[r0] = r18;
            r0 = 13;
            r7[r0] = r2;
            r0 = 14;
            r7[r0] = r16;
            r18 = r15.innerBlockBg;
            r0 = 15;
            r7[r0] = r18;
            r18 = r15.text;
            r0 = 16;
            r7[r0] = r18;
            r0 = 17;
            r7[r0] = r9;
            r10 = r9;
          case 1137:
            r9 = r7[18];
            if (!(r9 === r17)) { block = 1175; continue; }
            r9 = r7[19];
            if (!(r9 === r16)) { block = 1175; continue; }
            r18 = r7[20];
            r9 = r15.text;
            if (!(r18 === r9)) { block = 1175; continue; }
            r9 = r7[21];
            block = 1368; continue;
          case 1175:
            r5 = null;
            if (!r17) { block = 1332; continue; }
            r21 = r14[4];
            r20 = r21.jsx;
            r18 = r14[2];
            r19 = r18.default;
            r18 = {haptic: false, style: null, onPressIn: null, onPress: null, accessibilityLabel: null, children: null};
            r25 = r14[8];
            r22 = r25.busySendOption;
            r18.style = r22;
            r22 = r14[5];
            r18.onPressIn = r22;
            r18.onPress = r17;
            r24 = "chat.composer.stop";
            r22 = Reflect.apply(r16, r1, [r24]);
            r18.accessibilityLabel = r22;
            r23 = r21.jsx;
            r21 = r14[3];
            r22 = r21.default;
            r21 = {style: null, children: null};
            r26 = r25.busySendText;
            r25 = [];
            r25[0] = r26;
            r26 = {color: null};
            r27 = r15.text;
            r26.color = r27;
            r25[1] = r26;
            r21.style = r25;
            r24 = Reflect.apply(r16, r1, [r24]);
            r21.children = r24;
            r21 = Reflect.apply(r23, r1, [r22, r21]);
            r18.children = r21;
            r5 = Reflect.apply(r20, r1, [r19, r18]);
          case 1332:
            r0 = 18;
            r7[r0] = r17;
            r0 = 19;
            r7[r0] = r16;
            r15 = r15.text;
            r0 = 20;
            r7[r0] = r15;
            r0 = 21;
            r7[r0] = r5;
            r9 = r5;
          case 1368:
            r5 = r7[22];
            if (!(r5 === r12)) { block = 1414; continue; }
            r5 = r7[23];
            if (!(r5 === r11)) { block = 1414; continue; }
            r5 = r7[24];
            if (!(r5 === r10)) { block = 1414; continue; }
            r5 = r7[25];
            if (!(r5 === r9)) { block = 1414; continue; }
            r5 = r7[26];
            if (!(r5 === r8)) { block = 1414; continue; }
            r5 = r7[27];
            block = 1527; continue;
          case 1414:
            r14 = r14[4];
            r14 = r14.jsxs;
            r6 = r6[8];
            r6 = Reflect.apply(r13, r1, [r6]);
            r13 = r6.MenuPresence;
            r6 = {visible: null, style: null, children: null};
            r6.visible = r8;
            r6.style = r12;
            r15 = [];
            r15[0] = r11;
            r15[1] = r10;
            r15[2] = r9;
            r6.children = r15;
            r6 = Reflect.apply(r14, r1, [r13, r6]);
            r0 = 22;
            r7[r0] = r12;
            r0 = 23;
            r7[r0] = r11;
            r0 = 24;
            r7[r0] = r10;
            r0 = 25;
            r7[r0] = r9;
            r0 = 26;
            r7[r0] = r8;
            r0 = 27;
            r7[r0] = r6;
            r5 = r6;
          case 1527:
            return r5;
        }
      }
    }, env);
  }

  // F18453 · _temp3
  function make18453(env) {
    return H.capture(function _temp3() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_prepareHaptic = value4.prepareHaptic;
      return get_prepareHaptic("stop");
    }, env);
  }

  // F18454 · _temp2
  function make18454(env) {
    return H.capture(function _temp2() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_prepareHaptic = value4.prepareHaptic;
      return get_prepareHaptic("send");
    }, env);
  }

  // F18455 · _temp
  function make18455(env) {
    return H.capture(function _temp() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_prepareHaptic = value4.prepareHaptic;
      return get_prepareHaptic("send");
    }, env);
  }

  // F29244 · onPress
  function make29244(env) {
    return H.capture(function onPress() {
      const value = env[0];
      return value("queue");
    }, env);
  }

  // F29245 · onPress
  function make29245(env) {
    return H.capture(function onPress() {
      const value = env[0];
      return value("steer");
    }, env);
  }

  return make2831(void 0);
};
