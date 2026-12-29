// Metro 2949 · SidebarToggleButton
module.exports = function(H) {
  // F2950
  function make2950(env) {
    return H.capture(function module2949(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      scope[3] = imported2;
      exports.default = make18985(scope);
      const get_StyleSheet = imported.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value4 = {menuButton: null};
      const value5 = {width: null, height: null, alignItems: "center", justifyContent: "center"};
      const value6 = dependencies[8];
      const imported3 = metroRequire(value6);
      const get_TOP_BAR_CONTROL_SIZE = imported3.TOP_BAR_CONTROL_SIZE;
      value5.width = get_TOP_BAR_CONTROL_SIZE;
      const value7 = dependencies[8];
      const imported4 = metroRequire(value7);
      const get_TOP_BAR_CONTROL_SIZE2 = imported4.TOP_BAR_CONTROL_SIZE;
      value5.height = get_TOP_BAR_CONTROL_SIZE2;
      value4.menuButton = value5;
      const value8 = Reflect.apply(get_create, get_StyleSheet, [value4]);
      scope[4] = value8;
      return void 0;
    }, env);
  }

  // F18985 · SidebarToggleButton
  function make18985(env) {
    return H.capture(function SidebarToggleButton(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r9 = r11[0];
            r2 = r11[1];
            r3 = r2[2];
            r1 = void 0;
            r3 = Reflect.apply(r9, r1, [r3]);
            r3 = r3.c;
            r0 = 20;
            r4 = Reflect.apply(r3, r1, [r0]);
            r3 = arg1;
            r7 = r3.onPress;
            r3 = r2[3];
            r3 = Reflect.apply(r9, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r14 = r3.colors;
            r3 = r2[4];
            r3 = Reflect.apply(r9, r1, [r3]);
            r3 = r3.useT;
            r13 = Reflect.apply(r3, r1, []);
            r3 = r2[5];
            r3 = Reflect.apply(r9, r1, [r3]);
            r3 = r3.useTabletLayout;
            r5 = Reflect.apply(r3, r1, []);
            r3 = r4[0];
            if (!(r3 === r13)) { block = 117; continue; }
            r6 = r4[1];
            block = 142; continue;
          case 117:
            r3 = "drawer.sidebar.open";
            r3 = Reflect.apply(r13, r1, [r3]);
            r0 = 0;
            r4[r0] = r13;
            r0 = 1;
            r4[r0] = r3;
            r6 = r3;
          case 142:
            r8 = r4[2];
            r3 = r14.text;
            if (!(r8 === r3)) { block = 161; continue; }
            r8 = r4[3];
            block = 232; continue;
          case 161:
            r3 = r11[3];
            r12 = r3.jsx;
            r3 = r2[6];
            r3 = Reflect.apply(r9, r1, [r3]);
            r10 = r3.IconMenuOutline18;
            r3 = {size: 20, color: null};
            r15 = r14.text;
            r3.color = r15;
            r3 = Reflect.apply(r12, r1, [r10, r3]);
            r10 = r14.text;
            r0 = 2;
            r4[r0] = r10;
            r0 = 3;
            r4[r0] = r3;
            r8 = r3;
          case 232:
            if (!r5) { block = 539; continue; }
            r3 = r5.toggleSidebar;
            r10 = r5.sidebarHidden;
            if (r10) { block = 400; continue; }
            r10 = r4[8];
            if (!(r10 === r13)) { block = 270; continue; }
            r10 = r4[9];
            block = 296; continue;
          case 270:
            r12 = "drawer.sidebar.hide";
            r12 = Reflect.apply(r13, r1, [r12]);
            r0 = 8;
            r4[r0] = r13;
            r0 = 9;
            r4[r0] = r12;
            r10 = r12;
          case 296:
            r15 = r4[10];
            r12 = r14.text;
            if (!(r15 === r12)) { block = 315; continue; }
            r12 = r4[11];
            block = 386; continue;
          case 315:
            r15 = r11[3];
            r17 = r15.jsx;
            r15 = r2[6];
            r15 = Reflect.apply(r9, r1, [r15]);
            r16 = r15.IconSidebarHideOutline18;
            r15 = {size: 20, color: null};
            r18 = r14.text;
            r15.color = r18;
            r15 = Reflect.apply(r17, r1, [r16, r15]);
            r16 = r14.text;
            r0 = 10;
            r4[r0] = r16;
            r0 = 11;
            r4[r0] = r15;
            r12 = r15;
          case 386:
            r8 = r12;
            r6 = r10;
            r7 = r3;
            block = 539; continue;
          case 400:
            r10 = r4[4];
            if (!(r10 === r13)) { block = 414; continue; }
            r10 = r4[5];
            block = 440; continue;
          case 414:
            r12 = "drawer.sidebar.show";
            r12 = Reflect.apply(r13, r1, [r12]);
            r0 = 4;
            r4[r0] = r13;
            r0 = 5;
            r4[r0] = r12;
            r10 = r12;
          case 440:
            r13 = r4[6];
            r12 = r14.text;
            if (!(r13 === r12)) { block = 459; continue; }
            r12 = r4[7];
            block = 530; continue;
          case 459:
            r13 = r11[3];
            r16 = r13.jsx;
            r13 = r2[6];
            r13 = Reflect.apply(r9, r1, [r13]);
            r15 = r13.IconSidebarShowOutline18;
            r13 = {size: 20, color: null};
            r17 = r14.text;
            r13.color = r17;
            r13 = Reflect.apply(r16, r1, [r15, r13]);
            r14 = r14.text;
            r0 = 6;
            r4[r0] = r14;
            r0 = 7;
            r4[r0] = r13;
            r12 = r13;
          case 530:
            r8 = r12;
            r6 = r10;
            r7 = r3;
          case 539:
            r10 = r4[12];
            r3 = globalThis;
            r13 = H.globalValue("Symbol");
            r12 = r13.for;
            r3 = "react.memo_cache_sentinel";
            r3 = Reflect.apply(r12, r13, [r3]);
            if (r10 === r3) { block = 575; continue; }
            r10 = r4[12];
            block = 595; continue;
          case 575:
            r3 = {top: 10, bottom: 10, left: 10, right: 10};
            r0 = 12;
            r4[r0] = r3;
            r10 = r3;
          case 595:
            r3 = "menu";
            if (!r5) { block = 622; continue; }
            r12 = r5.sidebarHidden;
            r5 = "hide";
            if (!r12) { block = 619; continue; }
            r5 = "show";
          case 619:
            r3 = r5;
          case 622:
            r5 = r4[13];
            if (!(r5 === r8)) { block = 644; continue; }
            r5 = r4[14];
            if (!(r5 === r3)) { block = 644; continue; }
            r5 = r4[15];
            block = 712; continue;
          case 644:
            r12 = r11[3];
            r12 = r12.jsx;
            r2 = r2[7];
            r2 = Reflect.apply(r9, r1, [r2]);
            r9 = r2.SpringSwap;
            r2 = {token: null, children: null};
            r2.token = r3;
            r2.children = r8;
            r2 = Reflect.apply(r12, r1, [r9, r2]);
            r0 = 13;
            r4[r0] = r8;
            r0 = 14;
            r4[r0] = r3;
            r0 = 15;
            r4[r0] = r2;
            r5 = r2;
          case 712:
            r2 = r4[16];
            if (!(r2 === r7)) { block = 742; continue; }
            r2 = r4[17];
            if (!(r2 === r6)) { block = 742; continue; }
            r2 = r4[18];
            if (!(r2 === r5)) { block = 742; continue; }
            r2 = r4[19];
            block = 838; continue;
          case 742:
            r3 = r11[3];
            r9 = r3.jsx;
            r3 = r11[2];
            r8 = r3.TouchableOpacity;
            r3 = {style: null, onPress: null, activeOpacity: 0.6, hitSlop: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r11 = r11[4];
            r11 = r11.menuButton;
            r3.style = r11;
            r3.onPress = r7;
            r3.hitSlop = r10;
            r3.accessibilityLabel = r6;
            r3.children = r5;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 16;
            r4[r0] = r7;
            r0 = 17;
            r4[r0] = r6;
            r0 = 18;
            r4[r0] = r5;
            r0 = 19;
            r4[r0] = r3;
            r2 = r3;
          case 838:
            return r2;
        }
      }
    }, env);
  }

  return make2950(void 0);
};
