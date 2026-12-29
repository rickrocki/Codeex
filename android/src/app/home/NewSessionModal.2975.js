// Metro 2975 · NewSessionModal
module.exports = function(H) {
  // F2976
  function make2976(env) {
    return H.capture(function module2975(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make19037(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NewSessionModal = make19036(scope);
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
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {hint: null, wsItem: null, wsItemText: null, deviceItem: null, deviceStatus: null};
      const value11 = {fontSize: 12, paddingHorizontal: 12, paddingBottom: 4};
      value10.hint = value11;
      const value12 = {flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 13, paddingHorizontal: 12, borderRadius: 10};
      value10.wsItem = value12;
      const value13 = {flex: 1, fontSize: 15, marginRight: 8};
      value10.wsItemText = value13;
      const value14 = {flexDirection: "row", alignItems: "center", paddingVertical: 10, paddingHorizontal: 12, borderRadius: 10};
      value10.deviceItem = value14;
      const value15 = {fontSize: 12, marginLeft: 8};
      value10.deviceStatus = value15;
      const value16 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[7] = value16;
      return void 0;
    }, env);
  }

  // F19036 · NewSessionModal
  function make19036(env) {
    return H.capture(function NewSessionModal(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39;
      r9 = H.scope(env);
      r4 = arg1;
      r7 = r4.visible;
      r20 = r4.creating;
      r9[0] = r20;
      r16 = r4.cwds;
      r26 = r4.devices;
      r1 = void 0;
      if (!(!(r26 === r1))) {
        r26 = [];
      }
      r10 = env;
      r5 = r4.selectedDeviceId;
      r9[1] = r5;
      r5 = r4.onDeviceSelect;
      r9[2] = r5;
      r5 = r4.onSelect;
      r9[3] = r5;
      r13 = r4.onCancel;
      r9[4] = r1;
      r9[5] = r1;
      r5 = r10[0];
      r4 = r10[1];
      r6 = r4[6];
      r6 = Reflect.apply(r5, r1, [r6]);
      r6 = r6.useTheme;
      r6 = Reflect.apply(r6, r1, []);
      r19 = r6.colors;
      r9[4] = r19;
      r8 = r10[3];
      r12 = r8.StyleSheet;
      r11 = r12.create;
      r6 = {title: null, item: null, cancel: null, cancelText: null};
      r14 = {fontSize: 15, fontWeight: "700", color: null, padding: 12, paddingBottom: 8};
      r15 = r19.text;
      r14.color = r15;
      r6.title = r14;
      r14 = {paddingVertical: 13, paddingHorizontal: 12, borderRadius: 10};
      r6.item = r14;
      r14 = {borderTopWidth: null, borderTopColor: null, marginTop: 4};
      r15 = r8.StyleSheet;
      r15 = r15.hairlineWidth;
      r14.borderTopWidth = r15;
      r15 = r19.menuHairline;
      r14.borderTopColor = r15;
      r6.cancel = r14;
      r14 = {fontSize: 15, color: null, textAlign: "center", fontWeight: "500"};
      r15 = r19.errorSoft;
      r14.color = r15;
      r6.cancelText = r14;
      r14 = Reflect.apply(r11, r12, [r6]);
      r6 = r4[7];
      r6 = Reflect.apply(r5, r1, [r6]);
      r6 = r6.useT;
      r15 = Reflect.apply(r6, r1, []);
      r9[5] = r15;
      r6 = r26.length;
      r0 = 1;
      r3 = r6 > r0;
      r6 = r10[2];
      r6 = r6.useRef;
      r6 = Reflect.apply(r6, r1, [r7]);
      if (r7) {
        r2 = true;
        r6.current = r2;
      }
      r6 = r6.current;
      if (!(r6)) {
        r2 = null;
        return r2;
      }
      r12 = r10[5];
      r6 = r12.jsxs;
      r4 = r4[8];
      r4 = Reflect.apply(r5, r1, [r4]);
      r5 = r4.BottomMenuModal;
      r4 = {visible: null, onCancel: null, children: null};
      r4.visible = r7;
      r4.onCancel = r13;
      r18 = r12.jsx;
      r11 = r10[4];
      r17 = r11.default;
      r7 = {style: null, children: null};
      r21 = r14.title;
      r7.style = r21;
      r21 = "sessions.newChat.title";
      r21 = Reflect.apply(r15, r1, [r21]);
      r7.children = r21;
      r17 = Reflect.apply(r18, r1, [r17, r7]);
      r7 = [];
      r7[0] = r17;
      r17 = null;
      if (r3) {
        r22 = r12.jsxs;
        r21 = r12.Fragment;
        r18 = {children: null};
        r25 = r12.jsx;
        r24 = r11.default;
        r23 = {style: null, children: null};
        r27 = r10[7];
        r28 = r27.hint;
        r27 = [];
        r27[0] = r28;
        r28 = {color: null};
        r29 = r19.textMuted;
        r28.color = r29;
        r27[1] = r28;
        r23.style = r27;
        r27 = "sessions.newChat.device";
        r27 = Reflect.apply(r15, r1, [r27]);
        r23.children = r27;
        r24 = Reflect.apply(r25, r1, [r24, r23]);
        r23 = [];
        r23[0] = r24;
        r25 = r26.map;
        r24 = make29962(r9);
        r24 = Reflect.apply(r25, r26, [r24]);
        r23[1] = r24;
        r18.children = r23;
        r17 = Reflect.apply(r22, r1, [r21, r18]);
      }
      r7[1] = r17;
      r21 = r12.jsx;
      r18 = r11.default;
      r17 = {style: null, children: null};
      r22 = r10[7];
      r23 = r22.hint;
      r22 = [];
      r22[0] = r23;
      r23 = {color: null};
      r24 = r19.textMuted;
      r23.color = r24;
      r22[1] = r23;
      r17.style = r22;
      r22 = "sessions.newChat.workspaceHint";
      r22 = Reflect.apply(r15, r1, [r22]);
      r17.children = r22;
      r17 = Reflect.apply(r21, r1, [r18, r17]);
      r7[2] = r17;
      r18 = r12.jsx;
      r17 = r10[6];
      r10 = {text: null, accessibilityLabel: null, creating: null, onPress: null, colors: null};
      r21 = "sessions.defaultWorkspaceShort";
      r21 = Reflect.apply(r15, r1, [r21]);
      r10.text = r21;
      r21 = "sessions.defaultWorkspace";
      r21 = Reflect.apply(r15, r1, [r21]);
      r10.accessibilityLabel = r21;
      r10.creating = r20;
      r20 = make29963(r9);
      r10.onPress = r20;
      r10.colors = r19;
      r10 = Reflect.apply(r18, r1, [r17, r10]);
      r7[3] = r10;
      r10 = r16.map;
      r9 = make29964(r9);
      r9 = Reflect.apply(r10, r16, [r9]);
      r7[4] = r9;
      r10 = r12.jsx;
      r9 = r8.TouchableOpacity;
      r8 = {style: null, onPress: null, children: null};
      r17 = r14.item;
      r16 = [];
      r16[0] = r17;
      r17 = r14.cancel;
      r16[1] = r17;
      r8.style = r16;
      r8.onPress = r13;
      r13 = r12.jsx;
      r12 = r11.default;
      r11 = {style: null, children: null};
      r14 = r14.cancelText;
      r11.style = r14;
      r14 = "common.cancel";
      r14 = Reflect.apply(r15, r1, [r14]);
      r11.children = r14;
      r11 = Reflect.apply(r13, r1, [r12, r11]);
      r8.children = r11;
      r8 = Reflect.apply(r10, r1, [r9, r8]);
      r7[5] = r8;
      r4.children = r7;
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F19037 · WsRow
  function make19037(env) {
    return H.capture(function WsRow(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r4 = arg1;
            r11 = r13[0];
            r3 = r13[1];
            r5 = r3[10];
            r1 = void 0;
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.c;
            r0 = 15;
            r5 = Reflect.apply(r5, r1, [r0]);
            r12 = r4.text;
            r8 = r4.accessibilityLabel;
            r10 = r4.creating;
            r9 = r4.onPress;
            r4 = r4.colors;
            r2 = null;
            if (!(r8 == r2)) { block = 73; continue; }
            r8 = r12;
          case 73:
            r7 = r5[0];
            r6 = r4.text;
            if (!(r7 === r6)) { block = 92; continue; }
            r14 = r5[1];
            block = 150; continue;
          case 92:
            r6 = r13[7];
            r7 = r6.wsItemText;
            r6 = [];
            r6[0] = r7;
            r7 = {color: null};
            r15 = r4.text;
            r7.color = r15;
            r6[1] = r7;
            r7 = r4.text;
            r0 = 0;
            r5[r0] = r7;
            r0 = 1;
            r5[r0] = r6;
            r14 = r6;
          case 150:
            r6 = r5[2];
            if (!(r6 === r14)) { block = 172; continue; }
            r6 = r5[3];
            if (!(r6 === r12)) { block = 172; continue; }
            r7 = r5[4];
            block = 238; continue;
          case 172:
            r6 = r13[5];
            r16 = r6.jsx;
            r6 = r13[4];
            r15 = r6.default;
            r6 = {style: null, numberOfLines: 1, children: null};
            r6.style = r14;
            r6.children = r12;
            r6 = Reflect.apply(r16, r1, [r15, r6]);
            r0 = 2;
            r5[r0] = r14;
            r0 = 3;
            r5[r0] = r12;
            r0 = 4;
            r5[r0] = r6;
            r7 = r6;
          case 238:
            r12 = r5[5];
            r6 = r4.accent;
            if (!(r12 === r6)) { block = 281; continue; }
            r12 = r5[6];
            r6 = r4.textMuted;
            if (!(r12 === r6)) { block = 281; continue; }
            r6 = r5[7];
            if (!(r6 === r10)) { block = 281; continue; }
            r6 = r5[8];
            block = 411; continue;
          case 281:
            r12 = r13[5];
            r14 = r12.jsx;
            if (r10) { block = 335; continue; }
            r3 = r3[11];
            r3 = Reflect.apply(r11, r1, [r3]);
            r11 = r3.IconChevronRightOutline14;
            r3 = {size: 14, color: null};
            r12 = r4.textMuted;
            r3.color = r12;
            r3 = Reflect.apply(r14, r1, [r11, r3]);
            block = 370; continue;
          case 335:
            r11 = r13[3];
            r12 = r11.ActivityIndicator;
            r11 = {color: null, size: "small"};
            r15 = r4.accent;
            r11.color = r15;
            r3 = Reflect.apply(r14, r1, [r12, r11]);
          case 370:
            r11 = r4.accent;
            r0 = 5;
            r5[r0] = r11;
            r4 = r4.textMuted;
            r0 = 6;
            r5[r0] = r4;
            r0 = 7;
            r5[r0] = r10;
            r0 = 8;
            r5[r0] = r3;
            r6 = r3;
          case 411:
            r3 = r5[9];
            if (!(r3 === r10)) { block = 457; continue; }
            r3 = r5[10];
            if (!(r3 === r9)) { block = 457; continue; }
            r3 = r5[11];
            if (!(r3 === r8)) { block = 457; continue; }
            r3 = r5[12];
            if (!(r3 === r7)) { block = 457; continue; }
            r3 = r5[13];
            if (!(r3 === r6)) { block = 457; continue; }
            r3 = r5[14];
            block = 579; continue;
          case 457:
            r4 = r13[5];
            r12 = r4.jsxs;
            r4 = r13[3];
            r11 = r4.TouchableOpacity;
            r4 = {style: null, disabled: null, onPress: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r13 = r13[7];
            r13 = r13.wsItem;
            r4.style = r13;
            r4.disabled = r10;
            r4.onPress = r9;
            r4.accessibilityLabel = r8;
            r13 = [];
            r13[0] = r7;
            r13[1] = r6;
            r4.children = r13;
            r4 = Reflect.apply(r12, r1, [r11, r4]);
            r0 = 9;
            r5[r0] = r10;
            r0 = 10;
            r5[r0] = r9;
            r0 = 11;
            r5[r0] = r8;
            r0 = 12;
            r5[r0] = r7;
            r0 = 13;
            r5[r0] = r6;
            r0 = 14;
            r5[r0] = r4;
            r3 = r4;
          case 579:
            return r3;
        }
      }
    }, env);
  }

  // F29962
  function make29962(env) {
    return H.capture(function fn29962(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r11 = env;
      r7 = H.scope(env);
      r2 = arg1;
      r7[0] = r2;
      r6 = env.p;
      r9 = r6[5];
      r5 = r9.jsxs;
      r3 = r6[3];
      r4 = r3.TouchableOpacity;
      r3 = {style: null, disabled: null, onPress: null, children: null};
      r10 = r6[7];
      r8 = r10.deviceItem;
      r3.style = r8;
      r8 = r11[0];
      r3.disabled = r8;
      r7 = make35648(r7);
      r3.onPress = r7;
      r13 = r9.jsx;
      r8 = r6[4];
      r12 = r8.default;
      r6 = r10.wsItemText;
      r14 = [];
      r14[0] = r6;
      r7 = r2.deviceId;
      r6 = r11[1];
      if (!(r7 === r6)) {
        r7 = r11[4];
        r16 = r7.text;
      } else {
        r15 = r11[4];
        r16 = r15.accent;
        r7 = r15;
      }
      r6 = {style: null, numberOfLines: 1, children: null};
      r15 = {color: null};
      r15.color = r16;
      r14[1] = r15;
      r6.style = r14;
      r14 = r2.name;
      r6.children = r14;
      r0 = void 0;
      r12 = Reflect.apply(r13, r0, [r12, r6]);
      r6 = [];
      r6[0] = r12;
      r9 = r9.jsx;
      r8 = r8.default;
      r12 = r10.deviceStatus;
      r10 = [];
      r10[0] = r12;
      r12 = r2.online;
      r1 = false;
      if (!(r12 === r1)) {
        r13 = r7.accent;
      } else {
        r13 = r7.textMuted;
      }
      r7 = {style: null, children: null};
      r12 = {color: null};
      r12.color = r13;
      r10[1] = r12;
      r7.style = r10;
      r10 = r2.online;
      if (!(r10 === r1)) {
        r12 = r11[5];
        r10 = "sessions.newChat.online";
        r10 = Reflect.apply(r12, r0, [r10]);
      } else {
        r12 = r11[5];
        r11 = "sessions.newChat.offline";
        r10 = Reflect.apply(r12, r0, [r11]);
      }
      r7.children = r10;
      r7 = Reflect.apply(r9, r0, [r8, r7]);
      r6[1] = r7;
      r3.children = r6;
      r2 = r2.deviceId;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F29963 · onPress
  function make29963(env) {
    return H.capture(function onPress() {
      const value = env[3];
      const value2 = env[1];
      return value(null, void 0, value2);
    }, env);
  }

  // F29964
  function make29964(env) {
    return H.capture(function fn29964(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[5];
      const get_jsx = value.jsx;
      const value2 = get_p[6];
      const value3 = {text: null, creating: null, onPress: null, colors: null};
      const value4 = get_p[0];
      const value5 = get_p[1];
      const value6 = value5[9];
      const value7 = value4(value6);
      const get_shortCwd = value7.shortCwd;
      const value8 = env[5];
      const value9 = value8("sessions.ungrouped");
      const value10 = get_shortCwd(arg1, value9);
      value3.text = value10;
      const value11 = env[0];
      value3.creating = value11;
      value3.onPress = make35649(scope);
      const value12 = env[4];
      value3.colors = value12;
      return get_jsx(value2, value3, arg1);
    }, env);
  }

  // F35648 · onPress
  function make35648(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env.p;
      r4 = r2[2];
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r3 = env;
        r3 = r3[0];
        r3 = r3.deviceId;
        r2 = Reflect.apply(r4, r0, [r3]);
      }
      return r2;
    }, env);
  }

  // F35649 · onPress
  function make35649(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[3];
      const value2 = env[0];
      const value3 = get_p[1];
      return value(value2, void 0, value3);
    }, env);
  }

  return make2976(void 0);
};
