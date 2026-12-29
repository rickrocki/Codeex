// Metro 2706 · useChatHeaderLeftAction
module.exports = function(H) {
  // F2707
  function make2707(env) {
    return H.capture(function module2706(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useChatHeaderLeftAction = make17992(scope);
      const value2 = dependencies[0];
      metroRequire(value2);
      const value3 = dependencies[1];
      const imported = metroRequire(value3);
      scope[2] = imported;
      return void 0;
    }, env);
  }

  // F17992 · useChatHeaderLeftAction
  function make17992(env) {
    return H.capture(function useChatHeaderLeftAction(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r10 = env;
            r4 = arg1;
            r9 = r10[0];
            r3 = r10[1];
            r2 = r3[2];
            r1 = void 0;
            r2 = Reflect.apply(r9, r1, [r2]);
            r2 = r2.c;
            r0 = 26;
            r5 = Reflect.apply(r2, r1, [r0]);
            r2 = r4.subagentChat;
            r8 = r4.onBackHome;
            r15 = r4.sidebarOpen;
            r4 = r3[3];
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r6 = r4.colors;
            r4 = r3[4];
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.useT;
            r4 = Reflect.apply(r4, r1, []);
            r7 = r3[5];
            r7 = Reflect.apply(r9, r1, [r7]);
            r7 = r7.useTabletLayout;
            r12 = Reflect.apply(r7, r1, []);
            if (!r2) { block = 125; continue; }
            if (r8) { block = 685; continue; }
          case 125:
            r2 = void 0;
            if (!r15) { block = 900; continue; }
            if (r12) { block = 360; continue; }
            r11 = r5[18];
            r7 = r6.text;
            if (!(r11 === r7)) { block = 158; continue; }
            r14 = r5[19];
            block = 229; continue;
          case 158:
            r7 = r10[2];
            r13 = r7.jsx;
            r7 = r3[6];
            r7 = Reflect.apply(r9, r1, [r7]);
            r11 = r7.IconMenuOutline18;
            r7 = {size: 20, color: null};
            r16 = r6.text;
            r7.color = r16;
            r7 = Reflect.apply(r13, r1, [r11, r7]);
            r11 = r6.text;
            r0 = 18;
            r5[r0] = r11;
            r0 = 19;
            r5[r0] = r7;
            r14 = r7;
          case 229:
            r7 = r5[20];
            if (!(r7 === r4)) { block = 243; continue; }
            r13 = r5[21];
            block = 269; continue;
          case 243:
            r7 = "drawer.sidebar.open";
            r7 = Reflect.apply(r4, r1, [r7]);
            r0 = 20;
            r5[r0] = r4;
            r0 = 21;
            r5[r0] = r7;
            r13 = r7;
          case 269:
            r7 = r5[22];
            if (!(r7 === r15)) { block = 299; continue; }
            r7 = r5[23];
            if (!(r7 === r14)) { block = 299; continue; }
            r7 = r5[24];
            if (!(r7 === r13)) { block = 299; continue; }
            r7 = r5[25];
            block = 352; continue;
          case 299:
            r11 = {icon: null, label: null, onPress: null};
            r11.icon = r14;
            r11.label = r13;
            r11.onPress = r15;
            r0 = 22;
            r5[r0] = r15;
            r0 = 23;
            r5[r0] = r14;
            r0 = 24;
            r5[r0] = r13;
            r0 = 25;
            r5[r0] = r11;
            r7 = r11;
          case 352:
            r2 = r7;
            block = 900; continue;
          case 360:
            r11 = r12.sidebarHidden;
            r13 = r5[8];
            r7 = r6.text;
            if (!(r13 === r7)) { block = 393; continue; }
            r7 = r5[9];
            if (!(r7 === r11)) { block = 393; continue; }
            r14 = r5[10];
            block = 507; continue;
          case 393:
            r7 = r10[2];
            r16 = r7.jsx;
            r7 = r3[6];
            r13 = Reflect.apply(r9, r1, [r7]);
            if (r11) { block = 447; continue; }
            r15 = r13.IconSidebarHideOutline18;
            r7 = {size: 20, color: null};
            r17 = r6.text;
            r7.color = r17;
            r7 = Reflect.apply(r16, r1, [r15, r7]);
            block = 478; continue;
          case 447:
            r15 = r13.IconSidebarShowOutline18;
            r13 = {size: 20, color: null};
            r17 = r6.text;
            r13.color = r17;
            r7 = Reflect.apply(r16, r1, [r15, r13]);
          case 478:
            r13 = r6.text;
            r0 = 8;
            r5[r0] = r13;
            r0 = 9;
            r5[r0] = r11;
            r0 = 10;
            r5[r0] = r7;
            r14 = r7;
          case 507:
            r7 = r5[11];
            if (!(r7 === r11)) { block = 529; continue; }
            r7 = r5[12];
            if (!(r7 === r4)) { block = 529; continue; }
            r13 = r5[13];
            block = 576; continue;
          case 529:
            if (r11) { block = 543; continue; }
            r7 = "drawer.sidebar.hide";
            r7 = Reflect.apply(r4, r1, [r7]);
            block = 552; continue;
          case 543:
            r15 = "drawer.sidebar.show";
            r7 = Reflect.apply(r4, r1, [r15]);
          case 552:
            r0 = 11;
            r5[r0] = r11;
            r0 = 12;
            r5[r0] = r4;
            r0 = 13;
            r5[r0] = r7;
            r13 = r7;
          case 576:
            r7 = r5[14];
            if (!(r7 === r14)) { block = 612; continue; }
            r7 = r5[15];
            if (!(r7 === r13)) { block = 612; continue; }
            r11 = r5[16];
            r7 = r12.toggleSidebar;
            if (!(r11 === r7)) { block = 612; continue; }
            r7 = r5[17];
            block = 677; continue;
          case 612:
            r11 = {icon: null, label: null, onPress: null};
            r11.icon = r14;
            r11.label = r13;
            r15 = r12.toggleSidebar;
            r11.onPress = r15;
            r0 = 14;
            r5[r0] = r14;
            r0 = 15;
            r5[r0] = r13;
            r12 = r12.toggleSidebar;
            r0 = 16;
            r5[r0] = r12;
            r0 = 17;
            r5[r0] = r11;
            r7 = r11;
          case 677:
            r2 = r7;
            block = 900; continue;
          case 685:
            r11 = r5[0];
            r7 = r6.text;
            if (!(r11 === r7)) { block = 704; continue; }
            r7 = r5[1];
            block = 774; continue;
          case 704:
            r10 = r10[2];
            r10 = r10.jsx;
            r3 = r3[6];
            r3 = Reflect.apply(r9, r1, [r3]);
            r9 = r3.IconArrowLeftOutline18;
            r3 = {size: 18, color: null};
            r11 = r6.text;
            r3.color = r11;
            r3 = Reflect.apply(r10, r1, [r9, r3]);
            r6 = r6.text;
            r0 = 0;
            r5[r0] = r6;
            r0 = 1;
            r5[r0] = r3;
            r7 = r3;
          case 774:
            r3 = r5[2];
            if (!(r3 === r4)) { block = 788; continue; }
            r6 = r5[3];
            block = 814; continue;
          case 788:
            r3 = "chat.header.backParent";
            r3 = Reflect.apply(r4, r1, [r3]);
            r0 = 2;
            r5[r0] = r4;
            r0 = 3;
            r5[r0] = r3;
            r6 = r3;
          case 814:
            r3 = r5[4];
            if (!(r3 === r8)) { block = 844; continue; }
            r3 = r5[5];
            if (!(r3 === r7)) { block = 844; continue; }
            r3 = r5[6];
            if (!(r3 === r6)) { block = 844; continue; }
            r3 = r5[7];
            block = 897; continue;
          case 844:
            r4 = {icon: null, label: null, onPress: null};
            r4.icon = r7;
            r4.label = r6;
            r4.onPress = r8;
            r0 = 4;
            r5[r0] = r8;
            r0 = 5;
            r5[r0] = r7;
            r0 = 6;
            r5[r0] = r6;
            r0 = 7;
            r5[r0] = r4;
            r3 = r4;
          case 897:
            r2 = r3;
          case 900:
            return r2;
        }
      }
    }, env);
  }

  return make2707(void 0);
};
