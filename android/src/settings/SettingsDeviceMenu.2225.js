// Metro 2225 · SettingsDeviceMenu
module.exports = function(H) {
  // F2226
  function make2226(env) {
    return H.capture(function module2225(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15709(scope);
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
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {row: null, rowFlush: null, chip: null, label: null, option: null, optionLabel: null};
      const value14 = {flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 4};
      value13.row = value14;
      const value15 = {paddingHorizontal: 0};
      value13.rowFlush = value15;
      const value16 = {flexDirection: "row", alignItems: "center", flexShrink: 1, minWidth: 0, minHeight: 28, paddingHorizontal: 8, borderRadius: 8, gap: 4};
      value13.chip = value16;
      const value17 = {flexShrink: 1, minWidth: 0, fontSize: 13, lineHeight: 20, fontWeight: "500"};
      value13.label = value17;
      const value18 = {flexDirection: "row", alignItems: "center", gap: 8};
      value13.option = value18;
      const value19 = {flex: 1, minWidth: 0};
      value13.optionLabel = value19;
      const value20 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[7] = value20;
      return void 0;
    }, env);
  }

  // F15709 · SettingsDeviceMenu
  function make15709(env) {
    return H.capture(function SettingsDeviceMenu(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r15 = H.scope(env);
            r7 = arg1;
            r24 = r6[0];
            r9 = r6[1];
            r8 = r9[7];
            r2 = void 0;
            r8 = Reflect.apply(r24, r2, [r8]);
            r8 = r8.c;
            r0 = 11;
            r8 = Reflect.apply(r8, r2, [r0]);
            r11 = r7.devices;
            r12 = r7.selectedDeviceId;
            r15[0] = r12;
            r10 = r7.onPickDevice;
            r15[1] = r10;
            r10 = r7.active;
            r7 = r7.flush;
            r14 = true;
            if (r10 === r2) { block = 88; continue; }
            r14 = r10;
          case 88:
            r3 = false;
            r23 = false;
            if (r7 === r2) { block = 99; continue; }
            r23 = r7;
          case 99:
            r7 = r9[8];
            r7 = Reflect.apply(r24, r2, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r2, []);
            r26 = r7.colors;
            r15[2] = r26;
            r7 = r9[9];
            r7 = Reflect.apply(r24, r2, [r7]);
            r7 = r7.useT;
            r18 = Reflect.apply(r7, r2, []);
            r7 = r6[2];
            r10 = r7.useRef;
            r4 = null;
            r16 = Reflect.apply(r10, r2, [r4]);
            r10 = r7.useState;
            r13 = Reflect.apply(r10, r2, [r3]);
            r19 = r13;
            r10 = H.begin(r19);
            r13 = r19;
            step = H.next(r10); if (step) { r17 = step.value; } else { r10 = r17 = void 0; };
            r13 = r10;
            r3 = r13 === r2;
            r13 = void 0;
            if (r3) { block = 198; continue; }
            r13 = r17;
          case 198:
            r17 = void 0;
            if (r3) { block = 228; continue; }
            step = H.next(r10); if (step) { r19 = step.value; } else { r10 = r19 = void 0; };
            r20 = r10;
            r5 = r20 === r2;
            r17 = void 0;
            r3 = r5;
            if (r5) { block = 228; continue; }
            r17 = r19;
            r3 = r5;
          case 228:
            r15[3] = r17;
            if (r3) { block = 238; continue; }
            H.close(r10, false);
          case 238:
            r10 = r9[10];
            r10 = Reflect.apply(r24, r2, [r10]);
            r10 = r10.usePageVisible;
            r10 = Reflect.apply(r10, r2, []);
            if (!r14) { block = 263; continue; }
            r14 = r10;
          case 263:
            r15[4] = r14;
            r10 = r9[11];
            r10 = Reflect.apply(r24, r2, [r10]);
            r10 = r10.enabledDevices;
            r17 = Reflect.apply(r10, r2, [r11]);
            r15[5] = r17;
            r10 = r8[0];
            if (!(r10 === r12)) { block = 305; continue; }
            r11 = r8[1];
            block = 326; continue;
          case 305:
            r10 = make26126(r15);
            r0 = 0;
            r8[r0] = r12;
            r0 = 1;
            r8[r0] = r10;
            r11 = r10;
          case 326:
            r10 = r17.find;
            r10 = Reflect.apply(r10, r17, [r11]);
            r11 = r17.length;
            r0 = 1;
            r19 = void 0;
            if (!(r11 === r0)) { block = 354; continue; }
            r19 = r17[0];
          case 354:
            r15[6] = r19;
            r3 = r10 == r4;
            r22 = void 0;
            if (r3) { block = 372; continue; }
            r22 = r10.name;
          case 372:
            if (!(r22 == r4)) { block = 393; continue; }
            r3 = r19 == r4;
            r11 = void 0;
            if (r3) { block = 390; continue; }
            r11 = r19.name;
          case 390:
            r22 = r11;
          case 393:
            if (!(r22 == r4)) { block = 406; continue; }
            r11 = "misc.files.pickDevice";
            r22 = Reflect.apply(r18, r2, [r11]);
          case 406:
            r11 = r9[12];
            r11 = Reflect.apply(r24, r2, [r11]);
            r11 = r11.menuStyles;
            r11 = Reflect.apply(r11, r2, [r26]);
            r15[7] = r11;
            r12 = r7.useEffect;
            r11 = [];
            r11[0] = r14;
            r7 = r17.length;
            r11[1] = r7;
            r7 = make26127(r15);
            r7 = Reflect.apply(r12, r2, [r7, r11]);
            r7 = r17.length;
            r1 = 0;
            if (r7 === r1) { block = 1257; continue; }
            r11 = r8[2];
            r7 = r26.text;
            if (!(r11 === r7)) { block = 496; continue; }
            r28 = r8[3];
            block = 554; continue;
          case 496:
            r7 = r6[7];
            r11 = r7.label;
            r7 = [];
            r7[0] = r11;
            r11 = {color: null};
            r12 = r26.text;
            r11.color = r12;
            r7[1] = r11;
            r11 = r26.text;
            r1 = 2;
            r8[r1] = r11;
            r1 = 3;
            r8[r1] = r7;
            r28 = r7;
          case 554:
            r7 = r6[6];
            r12 = r7.jsxs;
            r11 = r7.Fragment;
            if (r10) { block = 576; continue; }
            r21 = null;
            if (!r19) { block = 670; continue; }
          case 576:
            r27 = r7.jsx;
            r20 = r9[13];
            r20 = Reflect.apply(r24, r2, [r20]);
            r25 = r20.DevicePlatformIcon;
            r20 = r9[14];
            r20 = Reflect.apply(r24, r2, [r20]);
            r30 = r20.deviceIconKind;
            r20 = r10;
            if (!(r20 == r4)) { block = 621; continue; }
            r20 = r19;
          case 621:
            r3 = r20 == r4;
            r29 = void 0;
            if (r3) { block = 636; continue; }
            r29 = r20.hostPlatform;
          case 636:
            r20 = {kind: null, size: 15, color: null};
            r29 = Reflect.apply(r30, r2, [r29]);
            r20.kind = r29;
            r29 = r26.text;
            r20.color = r29;
            r21 = Reflect.apply(r27, r2, [r25, r20]);
          case 670:
            r20 = [];
            r20[0] = r21;
            r27 = r7.jsx;
            r21 = r6[5];
            r25 = r21.default;
            r21 = {style: null, numberOfLines: 1, ellipsizeMode: "tail", children: null};
            r21.style = r28;
            r21.children = r22;
            r21 = Reflect.apply(r27, r2, [r25, r21]);
            r20[1] = r21;
            r21 = r17.length;
            r3 = r21 > r0;
            r21 = null;
            if (!r3) { block = 775; continue; }
            r25 = r7.jsx;
            r9 = r9[15];
            r9 = Reflect.apply(r24, r2, [r9]);
            r24 = r9.IconChevronDownOutline14;
            r9 = {size: 12, color: null};
            r26 = r26.textMuted;
            r9.color = r26;
            r21 = Reflect.apply(r25, r2, [r24, r9]);
          case 775:
            r9 = {children: null};
            r20[2] = r21;
            r9.children = r20;
            r21 = Reflect.apply(r12, r2, [r11, r9]);
            r9 = r6[3];
            r12 = r9.View;
            if (!r23) { block = 817; continue; }
            r11 = r6[7];
            r23 = r11.rowFlush;
          case 817:
            r11 = r8[4];
            if (!(r11 === r23)) { block = 831; continue; }
            r11 = r8[5];
            block = 869; continue;
          case 831:
            r20 = r6[7];
            r24 = r20.row;
            r20 = [];
            r20[0] = r24;
            r20[1] = r23;
            r1 = 4;
            r8[r1] = r23;
            r1 = 5;
            r8[r1] = r20;
            r11 = r20;
          case 869:
            if (!r19) { block = 875; continue; }
            if (r10) { block = 979; continue; }
          case 875:
            r20 = r7.jsx;
            r19 = r9.Pressable;
            r10 = {ref: null, collapsable: false, accessibilityRole: "button", accessibilityLabel: null, accessibilityValue: null, accessibilityState: null, onPress: null, style: null, children: null};
            r10.ref = r16;
            r23 = "misc.files.pickDevice";
            r23 = Reflect.apply(r18, r2, [r23]);
            r10.accessibilityLabel = r23;
            r23 = {text: null};
            r23.text = r22;
            r10.accessibilityValue = r23;
            r24 = r14;
            if (!r24) { block = 935; continue; }
            r24 = r13;
          case 935:
            r23 = {expanded: null};
            r23.expanded = r24;
            r10.accessibilityState = r23;
            r23 = make26128(r15);
            r10.onPress = r23;
            r23 = make26129(r15);
            r10.style = r23;
            r10.children = r21;
            r10 = Reflect.apply(r20, r2, [r19, r10]);
            block = 1043; continue;
          case 979:
            r20 = r7.jsx;
            r19 = r9.View;
            r9 = {style: null, accessible: true, accessibilityLabel: null, children: null};
            r23 = r6[7];
            r23 = r23.chip;
            r9.style = r23;
            r23 = {name: null};
            r23.name = r22;
            r22 = "drawer.device.a11y";
            r22 = Reflect.apply(r18, r2, [r22, r23]);
            r9.accessibilityLabel = r22;
            r9.children = r21;
            r10 = Reflect.apply(r20, r2, [r19, r9]);
          case 1043:
            r9 = null;
            if (!r14) { block = 1142; continue; }
            r9 = null;
            if (!r13) { block = 1142; continue; }
            r13 = r17.length;
            r3 = r13 > r0;
            r9 = null;
            if (!r3) { block = 1142; continue; }
            r14 = r7.jsx;
            r6 = r6[4];
            r13 = r6.default;
            r6 = {visible: true, anchor: null, title: null, onClose: null, children: null};
            r6.anchor = r16;
            r16 = "misc.files.pickDevice";
            r16 = Reflect.apply(r18, r2, [r16]);
            r6.title = r16;
            r16 = make26130(r15);
            r6.onClose = r16;
            r16 = r17.map;
            r15 = make26131(r15);
            r15 = Reflect.apply(r16, r17, [r15]);
            r6.children = r15;
            r9 = Reflect.apply(r14, r2, [r13, r6]);
          case 1142:
            r6 = r8[6];
            if (!(r6 === r12)) { block = 1180; continue; }
            r6 = r8[7];
            if (!(r6 === r11)) { block = 1180; continue; }
            r6 = r8[8];
            if (!(r6 === r10)) { block = 1180; continue; }
            r6 = r8[9];
            if (!(r6 === r9)) { block = 1180; continue; }
            r6 = r8[10];
            block = 1255; continue;
          case 1180:
            r13 = r7.jsxs;
            r7 = {style: null, children: null};
            r7.style = r11;
            r14 = [];
            r14[0] = r10;
            r14[1] = r9;
            r7.children = r14;
            r7 = Reflect.apply(r13, r2, [r12, r7]);
            r0 = 6;
            r8[r0] = r12;
            r0 = 7;
            r8[r0] = r11;
            r0 = 8;
            r8[r0] = r10;
            r0 = 9;
            r8[r0] = r9;
            r0 = 10;
            r8[r0] = r7;
            r6 = r7;
          case 1255:
            return r6;
          case 1257:
            return r4;
        }
      }
    }, env);
  }

  // F26126 · t3
  function make26126(env) {
    return H.capture(function t3(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[0];
      return get_deviceId === value;
    }, env);
  }

  // F26127
  function make26127(env) {
    return H.capture(function fn26127() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = r3[4];
            if (!r4) { block = 26; continue; }
            r4 = r3[5];
            r4 = r4.length;
            r0 = 2;
            if (!(r4 < r0)) { block = 39; continue; }
          case 26:
            r3 = r3[3];
            r2 = false;
            r1 = void 0;
            r3 = Reflect.apply(r3, r1, [r2]);
          case 39:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F26128 · onPress
  function make26128(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r2 = r3[6];
      if (!(r2)) {
        r4 = r3[3];
        r1 = true;
        r0 = void 0;
        r4 = Reflect.apply(r4, r0, [r1]);
      } else {
        r3 = r3[1];
        r2 = r2.deviceId;
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F26129 · style
  function make26129(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[7];
      r2 = r0.chip;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[2];
        r3 = r3.surface;
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F26130 · onClose
  function make26130(env) {
    return H.capture(function onClose() {
      const value = env[3];
      return value(false);
    }, env);
  }

  // F26131
  function make26131(env) {
    return H.capture(function fn26131(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r17 = env;
      r6 = H.scope(env);
      r1 = arg1;
      r6[0] = r1;
      r14 = env.p;
      r12 = r14[6];
      r4 = r12.jsx;
      r5 = r14[3];
      r3 = r5.Pressable;
      r2 = {style: null, accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, onPress: null, children: null};
      r7 = make33591(r17);
      r2.style = r7;
      r7 = r1.name;
      r2.accessibilityLabel = r7;
      r7 = {selected: null};
      r8 = r1.deviceId;
      r15 = r17[0];
      r0 = r8 === r15;
      r7.selected = r0;
      r2.accessibilityState = r7;
      r6 = make33592(r6);
      r2.onPress = r6;
      r7 = r12.jsxs;
      r6 = r5.View;
      r5 = {style: null, children: null};
      r9 = r14[7];
      r8 = r9.option;
      r5.style = r8;
      r18 = r12.jsx;
      r11 = r14[0];
      r10 = r14[1];
      r8 = r10[13];
      r0 = void 0;
      r8 = Reflect.apply(r11, r0, [r8]);
      r16 = r8.DevicePlatformIcon;
      r8 = {kind: null, size: 15, color: null};
      r13 = r10[14];
      r13 = Reflect.apply(r11, r0, [r13]);
      r19 = r13.deviceIconKind;
      r13 = r1.hostPlatform;
      r13 = Reflect.apply(r19, r0, [r13]);
      r8.kind = r13;
      r13 = r17[2];
      r19 = r13.textMuted;
      r8.color = r19;
      r16 = Reflect.apply(r18, r0, [r16, r8]);
      r8 = [];
      r8[0] = r16;
      r16 = r12.jsx;
      r14 = r14[5];
      r14 = r14.default;
      r17 = r17[7];
      r18 = r17.itemText;
      r17 = [];
      r17[0] = r18;
      r9 = r9.optionLabel;
      r17[1] = r9;
      r9 = r1.deviceId;
      r18 = r9 === r15;
      if (r18) {
        r9 = {color: null};
        r19 = r13.accent;
        r9.color = r19;
        r18 = r9;
      }
      r9 = {style: null, children: null};
      r17[2] = r18;
      r9.style = r17;
      r17 = r1.name;
      r9.children = r17;
      r9 = Reflect.apply(r16, r0, [r14, r9]);
      r8[1] = r9;
      r14 = r1.deviceId;
      r9 = null;
      if (!(!(r14 === r15))) {
        r12 = r12.jsx;
        r10 = r10[15];
        r10 = Reflect.apply(r11, r0, [r10]);
        r11 = r10.IconCheckOutline16;
        r10 = {size: 16, color: null};
        r13 = r13.accent;
        r10.color = r13;
        r9 = Reflect.apply(r12, r0, [r11, r10]);
      }
      r8[2] = r9;
      r5.children = r8;
      r5 = Reflect.apply(r7, r0, [r6, r5]);
      r2.children = r5;
      r1 = r1.deviceId;
      r1 = Reflect.apply(r4, r0, [r3, r2, r1]);
      return r1;
    }, env);
  }

  // F33591 · style
  function make33591(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env;
      r0 = r0[7];
      r2 = r0.item;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r1 = {opacity: 0.7};
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F33592 · onPress
  function make33592(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[3];
      value(false);
      const value2 = get_p[1];
      const value3 = env[0];
      const get_deviceId = value3.deviceId;
      value2(get_deviceId);
      return void 0;
    }, env);
  }

  return make2226(void 0);
};
