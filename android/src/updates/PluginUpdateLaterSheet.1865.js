// Metro 1865 · PluginUpdateLaterSheet
module.exports = function(H) {
  // F1866
  function make1866(env) {
    return H.capture(function module1865(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make12994(scope);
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
      const value9 = [];
      const value10 = {minutes: 60, key: "pluginLater.h1"};
      value9[0] = value10;
      const value11 = {minutes: 1440, key: "pluginLater.h24"};
      value9[1] = value11;
      const value12 = {minutes: 4320, key: "pluginLater.d3"};
      value9[2] = value12;
      scope[5] = value9;
      return void 0;
    }, env);
  }

  // F12994 · PluginUpdateLaterSheet
  function make12994(env) {
    return H.capture(function PluginUpdateLaterSheet(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r2 = H.scope(env);
            r7 = arg1;
            r10 = r11[0];
            r3 = r11[1];
            r4 = r3[5];
            r1 = void 0;
            r4 = Reflect.apply(r10, r1, [r4]);
            r4 = r4.c;
            r0 = 27;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r7.visible;
            r6 = r7.onPick;
            r2[0] = r6;
            r9 = r7.onCancel;
            r7 = r3[6];
            r7 = Reflect.apply(r10, r1, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r1, []);
            r8 = r7.colors;
            r7 = r3[7];
            r7 = Reflect.apply(r10, r1, [r7]);
            r7 = r7.useT;
            r12 = Reflect.apply(r7, r1, []);
            r2[1] = r12;
            r7 = r4[0];
            if (!(r7 === r8)) { block = 121; continue; }
            r14 = r4[1];
            block = 157; continue;
          case 121:
            r7 = r3[8];
            r7 = Reflect.apply(r10, r1, [r7]);
            r7 = r7.menuStyles;
            r7 = Reflect.apply(r7, r1, [r8]);
            r0 = 0;
            r4[r0] = r8;
            r0 = 1;
            r4[r0] = r7;
            r14 = r7;
          case 157:
            r2[2] = r14;
            r7 = r4[2];
            if (!(r7 === r12)) { block = 175; continue; }
            r8 = r4[3];
            block = 201; continue;
          case 175:
            r7 = "pluginLater.title";
            r7 = Reflect.apply(r12, r1, [r7]);
            r0 = 2;
            r4[r0] = r12;
            r0 = 3;
            r4[r0] = r7;
            r8 = r7;
          case 201:
            r13 = r4[4];
            r7 = r14.item;
            if (!(r13 === r7)) { block = 250; continue; }
            r13 = r4[5];
            r7 = r14.itemText;
            if (!(r13 === r7)) { block = 250; continue; }
            r7 = r4[6];
            if (!(r7 === r6)) { block = 250; continue; }
            r7 = r4[7];
            if (!(r7 === r12)) { block = 250; continue; }
            r7 = r4[8];
            block = 318; continue;
          case 250:
            r15 = r11[5];
            r13 = r15.map;
            r2 = make24128(r2);
            r2 = Reflect.apply(r13, r15, [r2]);
            r13 = r14.item;
            r0 = 4;
            r4[r0] = r13;
            r13 = r14.itemText;
            r0 = 5;
            r4[r0] = r13;
            r0 = 6;
            r4[r0] = r6;
            r0 = 7;
            r4[r0] = r12;
            r0 = 8;
            r4[r0] = r2;
            r7 = r2;
          case 318:
            r6 = r4[9];
            r2 = r14.cancel;
            if (!(r6 === r2)) { block = 351; continue; }
            r6 = r4[10];
            r2 = r14.item;
            if (!(r6 === r2)) { block = 351; continue; }
            r13 = r4[11];
            block = 409; continue;
          case 351:
            r6 = r14.item;
            r2 = [];
            r2[0] = r6;
            r6 = r14.cancel;
            r2[1] = r6;
            r6 = r14.cancel;
            r0 = 9;
            r4[r0] = r6;
            r6 = r14.item;
            r0 = 10;
            r4[r0] = r6;
            r0 = 11;
            r4[r0] = r2;
            r13 = r2;
          case 409:
            r17 = r14.cancelText;
            r2 = r4[12];
            if (!(r2 === r12)) { block = 429; continue; }
            r6 = r4[13];
            block = 455; continue;
          case 429:
            r2 = "pluginLater.cancel";
            r2 = Reflect.apply(r12, r1, [r2]);
            r0 = 12;
            r4[r0] = r12;
            r0 = 13;
            r4[r0] = r2;
            r6 = r2;
          case 455:
            r12 = r4[14];
            r2 = r14.cancelText;
            if (!(r12 === r2)) { block = 483; continue; }
            r2 = r4[15];
            if (!(r2 === r6)) { block = 483; continue; }
            r12 = r4[16];
            block = 551; continue;
          case 483:
            r2 = r11[4];
            r16 = r2.jsx;
            r2 = r11[3];
            r15 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r17;
            r2.children = r6;
            r2 = Reflect.apply(r16, r1, [r15, r2]);
            r14 = r14.cancelText;
            r0 = 14;
            r4[r0] = r14;
            r0 = 15;
            r4[r0] = r6;
            r0 = 16;
            r4[r0] = r2;
            r12 = r2;
          case 551:
            r2 = r4[17];
            if (!(r2 === r9)) { block = 581; continue; }
            r2 = r4[18];
            if (!(r2 === r13)) { block = 581; continue; }
            r2 = r4[19];
            if (!(r2 === r12)) { block = 581; continue; }
            r6 = r4[20];
            block = 658; continue;
          case 581:
            r2 = r11[4];
            r15 = r2.jsx;
            r2 = r11[2];
            r14 = r2.Pressable;
            r2 = {style: null, accessibilityRole: "button", onPress: null, children: null};
            r2.style = r13;
            r2.onPress = r9;
            r2.children = r12;
            r2 = Reflect.apply(r15, r1, [r14, r2]);
            r0 = 17;
            r4[r0] = r9;
            r0 = 18;
            r4[r0] = r13;
            r0 = 19;
            r4[r0] = r12;
            r0 = 20;
            r4[r0] = r2;
            r6 = r2;
          case 658:
            r2 = r4[21];
            if (!(r2 === r9)) { block = 704; continue; }
            r2 = r4[22];
            if (!(r2 === r8)) { block = 704; continue; }
            r2 = r4[23];
            if (!(r2 === r7)) { block = 704; continue; }
            r2 = r4[24];
            if (!(r2 === r6)) { block = 704; continue; }
            r2 = r4[25];
            if (!(r2 === r5)) { block = 704; continue; }
            r2 = r4[26];
            block = 817; continue;
          case 704:
            r11 = r11[4];
            r11 = r11.jsxs;
            r3 = r3[8];
            r3 = Reflect.apply(r10, r1, [r3]);
            r10 = r3.BottomMenuModal;
            r3 = {visible: null, title: null, onCancel: null, children: null};
            r3.visible = r5;
            r3.title = r8;
            r3.onCancel = r9;
            r12 = [];
            r12[0] = r7;
            r12[1] = r6;
            r3.children = r12;
            r3 = Reflect.apply(r11, r1, [r10, r3]);
            r0 = 21;
            r4[r0] = r9;
            r0 = 22;
            r4[r0] = r8;
            r0 = 23;
            r4[r0] = r7;
            r0 = 24;
            r4[r0] = r6;
            r0 = 25;
            r4[r0] = r5;
            r0 = 26;
            r4[r0] = r3;
            r2 = r3;
          case 817:
            return r2;
        }
      }
    }, env);
  }

  // F24128
  function make24128(env) {
    return H.capture(function fn24128(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_p = env.p;
      const value = get_p[4];
      const get_jsx = value.jsx;
      const value2 = get_p[2];
      const get_Pressable = value2.Pressable;
      const value3 = {style: null, accessibilityRole: "button", onPress: null, children: null};
      const value4 = env[2];
      const get_item = value4.item;
      value3.style = get_item;
      value3.onPress = make32549(scope);
      const get_jsx2 = value.jsx;
      const value5 = get_p[3];
      const get_default = value5.default;
      const value6 = {style: null, children: null};
      const get_itemText = value4.itemText;
      value6.style = get_itemText;
      const value7 = env[1];
      const get_key = arg1.key;
      const value8 = value7(get_key);
      value6.children = value8;
      const value9 = get_jsx2(get_default, value6);
      value3.children = value9;
      const get_minutes = arg1.minutes;
      return get_jsx(get_Pressable, value3, get_minutes);
    }, env);
  }

  // F32549 · onPress
  function make32549(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = env[0];
      const get_minutes = value2.minutes;
      return value(get_minutes);
    }, env);
  }

  return make1866(void 0);
};
