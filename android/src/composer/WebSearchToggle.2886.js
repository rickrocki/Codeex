// Metro 2886 · WebSearchToggle
module.exports = function(H) {
  // F2887
  function make2887(env) {
    return H.capture(function module2886(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make18664(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18663(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      const get_default2 = imported4.default;
      const value6 = dependencies[4];
      const imported5 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[2] = value7;
      const value8 = dependencies[5];
      const imported6 = metroRequire(value8);
      scope[3] = imported6;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value9 = {toggle: null};
      const value10 = {width: 28, height: 28, borderRadius: 8, alignItems: "center", justifyContent: "center"};
      value9.toggle = value10;
      const value11 = Reflect.apply(get_create, get_StyleSheet, [value9]);
      scope[5] = value11;
      return void 0;
    }, env);
  }

  // F18663 · WebSearchToggle
  function make18663(env) {
    return H.capture(function WebSearchToggle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r8 = H.scope(env);
            r6 = arg1;
            r12 = r4[0];
            r3 = r4[1];
            r5 = r3[6];
            r1 = void 0;
            r5 = Reflect.apply(r12, r1, [r5]);
            r5 = r5.c;
            r0 = 22;
            r5 = Reflect.apply(r5, r1, [r0]);
            r13 = r6.chatId;
            r8[0] = r13;
            r9 = r6.onUnconfigured;
            r8[1] = r9;
            r6 = r3[7];
            r6 = Reflect.apply(r12, r1, [r6]);
            r6 = r6.useT;
            r14 = Reflect.apply(r6, r1, []);
            r6 = r3[8];
            r6 = Reflect.apply(r12, r1, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r1, []);
            r7 = r6.colors;
            r6 = r3[9];
            r6 = Reflect.apply(r12, r1, [r6]);
            r6 = r6.useWebSearchEnabled;
            r11 = Reflect.apply(r6, r1, [r13]);
            r8[2] = r11;
            r6 = r3[10];
            r6 = Reflect.apply(r12, r1, [r6]);
            r6 = r6.useLocalAgentConfig;
            r16 = Reflect.apply(r6, r1, []);
            r6 = r3[11];
            r6 = Reflect.apply(r12, r1, [r6]);
            r6 = r6.useSearchConfig;
            r15 = Reflect.apply(r6, r1, []);
            r10 = r5[0];
            r6 = r16.channels;
            if (!(r10 === r6)) { block = 192; continue; }
            r6 = r5[1];
            if (!(r6 === r15)) { block = 192; continue; }
            r6 = r5[2];
            block = 248; continue;
          case 192:
            r10 = r3[11];
            r10 = Reflect.apply(r12, r1, [r10]);
            r17 = r10.resolveSearchTarget;
            r10 = r16.channels;
            r10 = Reflect.apply(r17, r1, [r15, r10]);
            r16 = r16.channels;
            r0 = 0;
            r5[r0] = r16;
            r0 = 1;
            r5[r0] = r15;
            r0 = 2;
            r5[r0] = r10;
            r6 = r10;
          case 248:
            r2 = null;
            r2 = r6 !== r2;
            r8[3] = r2;
            r15 = "transparent";
            if (!r11) { block = 270; continue; }
            r15 = r7.surface;
          case 270:
            r6 = r5[3];
            if (!(r6 === r15)) { block = 284; continue; }
            r10 = r5[4];
            block = 333; continue;
          case 284:
            r6 = r4[5];
            r16 = r6.toggle;
            r6 = [];
            r6[0] = r16;
            r16 = {backgroundColor: null};
            r16.backgroundColor = r15;
            r6[1] = r16;
            r0 = 3;
            r5[r0] = r15;
            r0 = 4;
            r5[r0] = r6;
            r10 = r6;
          case 333:
            r6 = r5[5];
            if (!(r6 === r13)) { block = 371; continue; }
            r6 = r5[6];
            if (!(r6 === r11)) { block = 371; continue; }
            r6 = r5[7];
            if (!(r6 === r9)) { block = 371; continue; }
            r6 = r5[8];
            if (!(r6 === r2)) { block = 371; continue; }
            r6 = r5[9];
            block = 414; continue;
          case 371:
            r8 = make29504(r8);
            r0 = 5;
            r5[r0] = r13;
            r0 = 6;
            r5[r0] = r11;
            r0 = 7;
            r5[r0] = r9;
            r0 = 8;
            r5[r0] = r2;
            r0 = 9;
            r5[r0] = r8;
            r6 = r8;
          case 414:
            r8 = r5[10];
            if (!(r8 === r11)) { block = 428; continue; }
            r9 = r5[11];
            block = 455; continue;
          case 428:
            r8 = {checked: null};
            r8.checked = r11;
            r0 = 10;
            r5[r0] = r11;
            r0 = 11;
            r5[r0] = r8;
            r9 = r8;
          case 455:
            r8 = r5[12];
            if (!(r8 === r14)) { block = 469; continue; }
            r8 = r5[13];
            block = 495; continue;
          case 469:
            r13 = "localAgentChat.composer.webSearchA11y";
            r13 = Reflect.apply(r14, r1, [r13]);
            r0 = 12;
            r5[r0] = r14;
            r0 = 13;
            r5[r0] = r13;
            r8 = r13;
          case 495:
            if (r11) { block = 505; continue; }
            r11 = r7.textMuted;
            block = 510; continue;
          case 505:
            r11 = r7.accent;
          case 510:
            r7 = r5[14];
            if (!(r7 === r11)) { block = 524; continue; }
            r7 = r5[15];
            block = 585; continue;
          case 524:
            r13 = r4[3];
            r13 = r13.jsx;
            r3 = r3[12];
            r3 = Reflect.apply(r12, r1, [r3]);
            r12 = r3.IconGlobeOutline18;
            r3 = {size: 16, color: null};
            r3.color = r11;
            r3 = Reflect.apply(r13, r1, [r12, r3]);
            r0 = 14;
            r5[r0] = r11;
            r0 = 15;
            r5[r0] = r3;
            r7 = r3;
          case 585:
            r3 = r5[16];
            if (!(r3 === r10)) { block = 631; continue; }
            r3 = r5[17];
            if (!(r3 === r9)) { block = 631; continue; }
            r3 = r5[18];
            if (!(r3 === r8)) { block = 631; continue; }
            r3 = r5[19];
            if (!(r3 === r7)) { block = 631; continue; }
            r3 = r5[20];
            if (!(r3 === r6)) { block = 631; continue; }
            r3 = r5[21];
            block = 730; continue;
          case 631:
            r11 = r4[3];
            r12 = r11.jsx;
            r4 = r4[2];
            r11 = r4.default;
            r4 = {onPress: null, style: null, accessibilityRole: "switch", accessibilityState: null, accessibilityLabel: null, children: null};
            r4.onPress = r6;
            r4.style = r10;
            r4.accessibilityState = r9;
            r4.accessibilityLabel = r8;
            r4.children = r7;
            r4 = Reflect.apply(r12, r1, [r11, r4]);
            r0 = 16;
            r5[r0] = r10;
            r0 = 17;
            r5[r0] = r9;
            r0 = 18;
            r5[r0] = r8;
            r0 = 19;
            r5[r0] = r7;
            r0 = 20;
            r5[r0] = r6;
            r0 = 21;
            r5[r0] = r4;
            r3 = r4;
          case 730:
            return r3;
        }
      }
    }, env);
  }

  // F18664 · _temp
  function make18664(env) {
    return H.capture(function _temp() {
      return void 0;
    }, env);
  }

  // F29504 · t4
  function make29504(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = r2[2];
      r0 = !r3;
      r4 = env.p;
      r6 = r4[0];
      r5 = r4[1];
      r5 = r5[9];
      r1 = void 0;
      r5 = Reflect.apply(r6, r1, [r5]);
      r6 = r5.setWebSearchEnabled;
      r5 = r2[0];
      r6 = Reflect.apply(r6, r1, [r5, r0]);
      r5 = r6.catch;
      r4 = r4[4];
      r4 = Reflect.apply(r5, r6, [r4]);
      if (!(r3)) {
        r0 = r2[3];
        if (!(r0)) {
          r2 = r2[1];
          r0 = null;
          if (!(r2 == r0)) {
            r2 = Reflect.apply(r2, r1, []);
          }
        }
      }
      return r1;
    }, env);
  }

  return make2887(void 0);
};
