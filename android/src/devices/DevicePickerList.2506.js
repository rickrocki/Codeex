// Metro 2506 · DevicePickerList
module.exports = function(H) {
  // F2507
  function make2507(env) {
    return H.capture(function module2506(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_DevicePickerList = make17175(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DevicePickerList = fn_DevicePickerList;
      exports.default = void 0;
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
      const value12 = {body: null, content: null, hint: null, row: null, name: null, note: null};
      const value13 = {flexGrow: 1, flexShrink: 1};
      value12.body = value13;
      const value14 = {paddingTop: 12, paddingBottom: 24, gap: 2};
      value12.content = value14;
      const value15 = {fontSize: 11.5, paddingHorizontal: 7, paddingBottom: 6};
      value12.hint = value15;
      const value16 = {flexDirection: "row", alignItems: "center", minHeight: 44, paddingHorizontal: 7, borderRadius: 10, gap: 8};
      value12.row = value16;
      const value17 = {flex: 1, fontSize: 13.5};
      value12.name = value17;
      const value18 = {fontSize: 10.5};
      value12.note = value18;
      const value19 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      scope[6] = value19;
      exports.default = fn_DevicePickerList;
      return void 0;
    }, env);
  }

  // F17175 · DevicePickerList
  function make17175(env) {
    return H.capture(function DevicePickerList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r12 = env;
            r4 = H.scope(env);
            r13 = arg1;
            r7 = r12[0];
            r5 = r12[1];
            r6 = r5[6];
            r2 = void 0;
            r6 = Reflect.apply(r7, r2, [r6]);
            r6 = r6.c;
            r1 = 30;
            r6 = Reflect.apply(r6, r2, [r1]);
            r11 = r13.devices;
            r10 = r13.onPick;
            r4[0] = r10;
            r8 = r13.hint;
            r9 = r13.horizontalInset;
            r13 = r13.pressFeedback;
            r1 = 12;
            r15 = r1;
            if (r9 === r2) { block = 87; continue; }
            r15 = r9;
          case 87:
            r9 = false;
            if (r13 === r2) { block = 96; continue; }
            r9 = r13;
          case 96:
            if (r9) { block = 110; continue; }
            r9 = r12[2];
            r14 = r9.Pressable;
            block = 119; continue;
          case 110:
            r9 = r12[4];
            r14 = r9.default;
          case 119:
            r4[1] = r14;
            r9 = r5[7];
            r9 = Reflect.apply(r7, r2, [r9]);
            r9 = r9.useTheme;
            r9 = Reflect.apply(r9, r2, []);
            r13 = r9.colors;
            r4[2] = r13;
            r5 = r5[8];
            r5 = Reflect.apply(r7, r2, [r5]);
            r5 = r5.useT;
            r5 = Reflect.apply(r5, r2, []);
            r4[3] = r5;
            r7 = r6[0];
            if (!(r7 === r15)) { block = 186; continue; }
            r9 = r6[1];
            block = 233; continue;
          case 186:
            r7 = r12[6];
            r16 = r7.content;
            r7 = [];
            r7[0] = r16;
            r16 = {paddingHorizontal: null};
            r16.paddingHorizontal = r15;
            r7[1] = r16;
            r0 = 0;
            r6[r0] = r15;
            r0 = 1;
            r6[r0] = r7;
            r9 = r7;
          case 233:
            r15 = r6[2];
            r7 = r13.textMuted;
            if (!(r15 === r7)) { block = 252; continue; }
            r16 = r6[3];
            block = 310; continue;
          case 252:
            r7 = r12[6];
            r15 = r7.hint;
            r7 = [];
            r7[0] = r15;
            r15 = {color: null};
            r17 = r13.textMuted;
            r15.color = r17;
            r7[1] = r15;
            r15 = r13.textMuted;
            r0 = 2;
            r6[r0] = r15;
            r0 = 3;
            r6[r0] = r7;
            r16 = r7;
          case 310:
            r15 = r6[4];
            r7 = r11.length;
            if (!(r15 === r7)) { block = 345; continue; }
            r7 = r6[5];
            if (!(r7 === r8)) { block = 345; continue; }
            r7 = r6[6];
            if (!(r7 === r5)) { block = 345; continue; }
            r15 = r6[7];
            block = 421; continue;
          case 345:
            r7 = r11.length;
            r0 = 0;
            if (r7 === r0) { block = 376; continue; }
            r3 = null;
            r7 = r8;
            if (!(r7 == r3)) { block = 374; continue; }
            r17 = "misc.files.pickDeviceHint";
            r7 = Reflect.apply(r5, r2, [r17]);
          case 374:
            block = 385; continue;
          case 376:
            r17 = "misc.files.noDevices";
            r7 = Reflect.apply(r5, r2, [r17]);
          case 385:
            r17 = r11.length;
            r0 = 4;
            r6[r0] = r17;
            r0 = 5;
            r6[r0] = r8;
            r0 = 6;
            r6[r0] = r5;
            r0 = 7;
            r6[r0] = r7;
            r15 = r7;
          case 421:
            r7 = r6[8];
            if (!(r7 === r16)) { block = 443; continue; }
            r7 = r6[9];
            if (!(r7 === r15)) { block = 443; continue; }
            r8 = r6[10];
            block = 505; continue;
          case 443:
            r7 = r12[5];
            r18 = r7.jsx;
            r7 = r12[3];
            r17 = r7.default;
            r7 = {style: null, children: null};
            r7.style = r16;
            r7.children = r15;
            r7 = Reflect.apply(r18, r2, [r17, r7]);
            r0 = 8;
            r6[r0] = r16;
            r0 = 9;
            r6[r0] = r15;
            r0 = 10;
            r6[r0] = r7;
            r8 = r7;
          case 505:
            r7 = r6[11];
            if (!(r7 === r14)) { block = 585; continue; }
            r15 = r6[12];
            r7 = r13.surface;
            if (!(r15 === r7)) { block = 585; continue; }
            r15 = r6[13];
            r7 = r13.text;
            if (!(r15 === r7)) { block = 585; continue; }
            r15 = r6[14];
            r7 = r13.textMuted;
            if (!(r15 === r7)) { block = 585; continue; }
            r7 = r6[15];
            if (!(r7 === r11)) { block = 585; continue; }
            r7 = r6[16];
            if (!(r7 === r10)) { block = 585; continue; }
            r7 = r6[17];
            if (!(r7 === r5)) { block = 585; continue; }
            r7 = r6[18];
            block = 807; continue;
          case 585:
            r15 = r6[19];
            if (!(r15 === r14)) { block = 654; continue; }
            r16 = r6[20];
            r15 = r13.surface;
            if (!(r16 === r15)) { block = 654; continue; }
            r16 = r6[21];
            r15 = r13.text;
            if (!(r16 === r15)) { block = 654; continue; }
            r16 = r6[22];
            r15 = r13.textMuted;
            if (!(r16 === r15)) { block = 654; continue; }
            r15 = r6[23];
            if (!(r15 === r10)) { block = 654; continue; }
            r15 = r6[24];
            if (!(r15 === r5)) { block = 654; continue; }
            r15 = r6[25];
            block = 726; continue;
          case 654:
            r4 = make27482(r4);
            r0 = 19;
            r6[r0] = r14;
            r16 = r13.surface;
            r0 = 20;
            r6[r0] = r16;
            r16 = r13.text;
            r0 = 21;
            r6[r0] = r16;
            r16 = r13.textMuted;
            r0 = 22;
            r6[r0] = r16;
            r0 = 23;
            r6[r0] = r10;
            r0 = 24;
            r6[r0] = r5;
            r0 = 25;
            r6[r0] = r4;
            r15 = r4;
          case 726:
            r4 = r11.map;
            r4 = Reflect.apply(r4, r11, [r15]);
            r0 = 11;
            r6[r0] = r14;
            r14 = r13.surface;
            r6[r1] = r14;
            r14 = r13.text;
            r1 = 13;
            r6[r1] = r14;
            r13 = r13.textMuted;
            r1 = 14;
            r6[r1] = r13;
            r1 = 15;
            r6[r1] = r11;
            r1 = 16;
            r6[r1] = r10;
            r1 = 17;
            r6[r1] = r5;
            r1 = 18;
            r6[r1] = r4;
            r7 = r4;
          case 807:
            r4 = r6[26];
            if (!(r4 === r9)) { block = 837; continue; }
            r4 = r6[27];
            if (!(r4 === r8)) { block = 837; continue; }
            r4 = r6[28];
            if (!(r4 === r7)) { block = 837; continue; }
            r4 = r6[29];
            block = 936; continue;
          case 837:
            r5 = r12[5];
            r11 = r5.jsxs;
            r5 = r12[2];
            r10 = r5.ScrollView;
            r5 = {style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, children: null};
            r12 = r12[6];
            r12 = r12.body;
            r5.style = r12;
            r5.contentContainerStyle = r9;
            r12 = [];
            r12[0] = r8;
            r12[1] = r7;
            r5.children = r12;
            r5 = Reflect.apply(r11, r2, [r10, r5]);
            r1 = 26;
            r6[r1] = r9;
            r1 = 27;
            r6[r1] = r8;
            r1 = 28;
            r6[r1] = r7;
            r1 = 29;
            r6[r1] = r5;
            r4 = r5;
          case 936:
            return r4;
        }
      }
    }, env);
  }

  // F27482 · _t
  function make27482(env) {
    return H.capture(function _t(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      r14 = env;
      r6 = H.scope(env);
      r2 = arg1;
      r6[0] = r2;
      r7 = env.p;
      r8 = r7[5];
      r5 = r8.jsxs;
      r4 = r14[1];
      r3 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
      r9 = make34326(r14);
      r3.style = r9;
      r9 = r2.name;
      r3.accessibilityLabel = r9;
      r6 = make34327(r6);
      r3.onPress = r6;
      r12 = r8.jsx;
      r11 = r7[3];
      r9 = r11.default;
      r6 = {style: null, numberOfLines: 1, children: null};
      r15 = r7[6];
      r10 = r15.name;
      r13 = [];
      r13[0] = r10;
      r16 = {color: null};
      r10 = r14[2];
      r17 = r10.text;
      r16.color = r17;
      r13[1] = r16;
      r6.style = r13;
      r13 = r2.name;
      r6.children = r13;
      r0 = void 0;
      r9 = Reflect.apply(r12, r0, [r9, r6]);
      r6 = [];
      r6[0] = r9;
      r12 = r2.online;
      r1 = false;
      r9 = null;
      if (!(!(r12 === r1))) {
        r13 = r8.jsx;
        r12 = r11.default;
        r11 = {style: null, numberOfLines: 1, children: null};
        r16 = r15.note;
        r15 = [];
        r15[0] = r16;
        r16 = {color: null};
        r17 = r10.textMuted;
        r16.color = r17;
        r15[1] = r16;
        r11.style = r15;
        r15 = r14[3];
        r14 = "misc.files.offline";
        r14 = Reflect.apply(r15, r0, [r14]);
        r11.children = r14;
        r9 = Reflect.apply(r13, r0, [r12, r11]);
      }
      r6[1] = r9;
      r9 = r8.jsx;
      r8 = r7[0];
      r7 = r7[1];
      r7 = r7[9];
      r7 = Reflect.apply(r8, r0, [r7]);
      r8 = r7.IconChevronRightOutline14;
      r7 = {size: 14, color: null};
      r10 = r10.textMuted;
      r7.color = r10;
      r7 = Reflect.apply(r9, r0, [r8, r7]);
      r6[2] = r7;
      r3.children = r6;
      r2 = r2.deviceId;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F34326 · style
  function make34326(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[6];
      r2 = r0.row;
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

  // F34327 · onPress
  function make34327(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      const get_deviceId = value2.deviceId;
      return value(get_deviceId);
    }, env);
  }

  return make2507(void 0);
};
