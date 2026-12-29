// Metro 2950 · SessionRenameModal
module.exports = function(H) {
  // F2951
  function make2951(env) {
    return H.capture(function module2950(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const get_default = imported2.default;
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported2, [imported3]);
      scope[3] = value5;
      const value6 = dependencies[1];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      exports.default = make18986(scope);
      const get_StyleSheet = imported.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {renameInput: null, renameActions: null, renameGhost: null, renameGhostText: null, renamePrimary: null, renamePrimaryText: null, saveBtnDisabled: null};
      const value11 = {borderRadius: 10, paddingHorizontal: 12, paddingVertical: 11, fontSize: 15, marginHorizontal: 4};
      value10.renameInput = value11;
      const value12 = {flexDirection: "row", gap: 10, marginTop: 14, padding: 4};
      value10.renameActions = value12;
      const value13 = {flex: 1, borderRadius: 12, borderCurve: "continuous", paddingVertical: 12, alignItems: "center"};
      value10.renameGhost = value13;
      const value14 = {fontSize: 15, fontWeight: "600"};
      value10.renameGhostText = value14;
      const value15 = {flex: 2, borderRadius: 12, borderCurve: "continuous", paddingVertical: 12, alignItems: "center"};
      value10.renamePrimary = value15;
      const value16 = {fontSize: 15, fontWeight: "600"};
      value10.renamePrimaryText = value16;
      const value17 = {opacity: 0.5};
      value10.saveBtnDisabled = value17;
      const value18 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[6] = value18;
      return void 0;
    }, env);
  }

  // F18986 · SessionRenameModal
  function make18986(env) {
    return H.capture(function SessionRenameModal(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r2 = H.scope(null);
            r6 = arg1;
            r10 = r11[0];
            r3 = r11[1];
            r4 = r3[5];
            r1 = void 0;
            r4 = Reflect.apply(r10, r1, [r4]);
            r4 = r4.c;
            r0 = 61;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r6.visible;
            r13 = r6.workspace;
            r7 = r6.value;
            r2[0] = r7;
            r19 = r6.onChangeText;
            r9 = r6.onCancel;
            r16 = r6.onSave;
            r2[1] = r16;
            r18 = r6.busy;
            r2[2] = r18;
            r6 = r3[6];
            r6 = Reflect.apply(r10, r1, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r1, []);
            r12 = r6.colors;
            r6 = r3[7];
            r6 = Reflect.apply(r10, r1, [r6]);
            r6 = r6.useT;
            r17 = Reflect.apply(r6, r1, []);
            r6 = r4[0];
            if (!(r6 === r17)) { block = 158; continue; }
            r6 = r4[1];
            if (!(r6 === r13)) { block = 158; continue; }
            r8 = r4[2];
            block = 204; continue;
          case 158:
            if (r13) { block = 172; continue; }
            r6 = "drawer.rename.titleSession";
            r6 = Reflect.apply(r17, r1, [r6]);
            block = 181; continue;
          case 172:
            r14 = "drawer.rename.titleWorkspace";
            r6 = Reflect.apply(r17, r1, [r14]);
          case 181:
            r0 = 0;
            r4[r0] = r17;
            r0 = 1;
            r4[r0] = r13;
            r0 = 2;
            r4[r0] = r6;
            r8 = r6;
          case 204:
            r13 = r4[3];
            r6 = r12.inputBg;
            if (!(r13 === r6)) { block = 237; continue; }
            r13 = r4[4];
            r6 = r12.text;
            if (!(r13 === r6)) { block = 237; continue; }
            r15 = r4[5];
            block = 319; continue;
          case 237:
            r6 = r11[6];
            r13 = r6.renameInput;
            r6 = [];
            r6[0] = r13;
            r13 = {backgroundColor: null, color: null};
            r14 = r12.inputBg;
            r13.backgroundColor = r14;
            r14 = r12.text;
            r13.color = r14;
            r6[1] = r13;
            r13 = r12.inputBg;
            r0 = 3;
            r4[r0] = r13;
            r13 = r12.text;
            r0 = 4;
            r4[r0] = r13;
            r0 = 5;
            r4[r0] = r6;
            r15 = r6;
          case 319:
            r6 = r4[6];
            if (!(r6 === r17)) { block = 333; continue; }
            r14 = r4[7];
            block = 359; continue;
          case 333:
            r6 = "drawer.rename.placeholder";
            r6 = Reflect.apply(r17, r1, [r6]);
            r0 = 6;
            r4[r0] = r17;
            r0 = 7;
            r4[r0] = r6;
            r14 = r6;
          case 359:
            r6 = r4[8];
            if (!(r6 === r18)) { block = 389; continue; }
            r6 = r4[9];
            if (!(r6 === r16)) { block = 389; continue; }
            r6 = r4[10];
            if (!(r6 === r7)) { block = 389; continue; }
            r13 = r4[11];
            block = 425; continue;
          case 389:
            r2 = make29812(r2);
            r0 = 8;
            r4[r0] = r18;
            r0 = 9;
            r4[r0] = r16;
            r0 = 10;
            r4[r0] = r7;
            r0 = 11;
            r4[r0] = r2;
            r13 = r2;
          case 425:
            r2 = r4[12];
            if (!(r2 === r19)) { block = 484; continue; }
            r2 = r4[13];
            if (!(r2 === r15)) { block = 484; continue; }
            r2 = r4[14];
            if (!(r2 === r14)) { block = 484; continue; }
            r2 = r4[15];
            if (!(r2 === r13)) { block = 484; continue; }
            r6 = r4[16];
            r2 = r12.placeholder;
            if (!(r6 === r2)) { block = 484; continue; }
            r2 = r4[17];
            if (!(r2 === r7)) { block = 484; continue; }
            r6 = r4[18];
            block = 604; continue;
          case 484:
            r2 = r11[5];
            r21 = r2.jsx;
            r2 = r11[4];
            r20 = r2.default;
            r2 = {style: null, value: null, onChangeText: null, autoFocus: true, maxLength: 120, placeholder: null, placeholderTextColor: null, returnKeyType: "done", onSubmitEditing: null};
            r2.style = r15;
            r2.value = r7;
            r2.onChangeText = r19;
            r2.placeholder = r14;
            r22 = r12.placeholder;
            r2.placeholderTextColor = r22;
            r2.onSubmitEditing = r13;
            r2 = Reflect.apply(r21, r1, [r20, r2]);
            r0 = 12;
            r4[r0] = r19;
            r0 = 13;
            r4[r0] = r15;
            r0 = 14;
            r4[r0] = r14;
            r0 = 15;
            r4[r0] = r13;
            r13 = r12.placeholder;
            r0 = 16;
            r4[r0] = r13;
            r0 = 17;
            r4[r0] = r7;
            r0 = 18;
            r4[r0] = r2;
            r6 = r2;
          case 604:
            r13 = r4[19];
            r2 = r12.menuBorder;
            if (!(r13 === r2)) { block = 624; continue; }
            r15 = r4[20];
            block = 685; continue;
          case 624:
            r2 = r11[6];
            r13 = r2.renameGhost;
            r2 = [];
            r2[0] = r13;
            r13 = {backgroundColor: null};
            r14 = r12.menuBorder;
            r13.backgroundColor = r14;
            r2[1] = r13;
            r13 = r12.menuBorder;
            r0 = 19;
            r4[r0] = r13;
            r0 = 20;
            r4[r0] = r2;
            r15 = r2;
          case 685:
            r13 = r4[21];
            r2 = r12.textSecondary;
            if (!(r13 === r2)) { block = 704; continue; }
            r19 = r4[22];
            block = 763; continue;
          case 704:
            r2 = r11[6];
            r13 = r2.renameGhostText;
            r2 = [];
            r2[0] = r13;
            r13 = {color: null};
            r14 = r12.textSecondary;
            r13.color = r14;
            r2[1] = r13;
            r13 = r12.textSecondary;
            r0 = 21;
            r4[r0] = r13;
            r0 = 22;
            r4[r0] = r2;
            r19 = r2;
          case 763:
            r2 = r4[23];
            if (!(r2 === r17)) { block = 777; continue; }
            r13 = r4[24];
            block = 803; continue;
          case 777:
            r2 = "common.cancel";
            r2 = Reflect.apply(r17, r1, [r2]);
            r0 = 23;
            r4[r0] = r17;
            r0 = 24;
            r4[r0] = r2;
            r13 = r2;
          case 803:
            r2 = r4[25];
            if (!(r2 === r19)) { block = 825; continue; }
            r2 = r4[26];
            if (!(r2 === r13)) { block = 825; continue; }
            r14 = r4[27];
            block = 887; continue;
          case 825:
            r2 = r11[5];
            r21 = r2.jsx;
            r2 = r11[3];
            r20 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r19;
            r2.children = r13;
            r2 = Reflect.apply(r21, r1, [r20, r2]);
            r0 = 25;
            r4[r0] = r19;
            r0 = 26;
            r4[r0] = r13;
            r0 = 27;
            r4[r0] = r2;
            r14 = r2;
          case 887:
            r2 = r4[28];
            if (!(r2 === r9)) { block = 917; continue; }
            r2 = r4[29];
            if (!(r2 === r15)) { block = 917; continue; }
            r2 = r4[30];
            if (!(r2 === r14)) { block = 917; continue; }
            r13 = r4[31];
            block = 995; continue;
          case 917:
            r2 = r11[5];
            r20 = r2.jsx;
            r2 = r11[2];
            r19 = r2.TouchableOpacity;
            r2 = {style: null, onPress: null, children: null};
            r2.style = r15;
            r2.onPress = r9;
            r2.children = r14;
            r2 = Reflect.apply(r20, r1, [r19, r2]);
            r0 = 28;
            r4[r0] = r9;
            r0 = 29;
            r4[r0] = r15;
            r0 = 30;
            r4[r0] = r14;
            r0 = 31;
            r4[r0] = r2;
            r13 = r2;
          case 995:
            r14 = r4[32];
            r2 = r12.primary;
            if (!(r14 === r2)) { block = 1014; continue; }
            r19 = r4[33];
            block = 1051; continue;
          case 1014:
            r2 = {backgroundColor: null};
            r14 = r12.primary;
            r2.backgroundColor = r14;
            r14 = r12.primary;
            r0 = 32;
            r4[r0] = r14;
            r0 = 33;
            r4[r0] = r2;
            r19 = r2;
          case 1051:
            r2 = r4[34];
            if (!(r2 === r18)) { block = 1073; continue; }
            r2 = r4[35];
            if (!(r2 === r7)) { block = 1073; continue; }
            r14 = r4[36];
            block = 1128; continue;
          case 1073:
            r2 = r7.trim;
            r15 = Reflect.apply(r2, r7, []);
            r2 = !r15;
            if (!r15) { block = 1091; continue; }
            r2 = r18;
          case 1091:
            if (!r2) { block = 1104; continue; }
            r15 = r11[6];
            r2 = r15.saveBtnDisabled;
          case 1104:
            r0 = 34;
            r4[r0] = r18;
            r0 = 35;
            r4[r0] = r7;
            r0 = 36;
            r4[r0] = r2;
            r14 = r2;
          case 1128:
            r2 = r4[37];
            if (!(r2 === r19)) { block = 1150; continue; }
            r2 = r4[38];
            if (!(r2 === r14)) { block = 1150; continue; }
            r15 = r4[39];
            block = 1200; continue;
          case 1150:
            r2 = r11[6];
            r20 = r2.renamePrimary;
            r2 = [];
            r2[0] = r20;
            r2[1] = r19;
            r2[2] = r14;
            r0 = 37;
            r4[r0] = r19;
            r0 = 38;
            r4[r0] = r14;
            r0 = 39;
            r4[r0] = r2;
            r15 = r2;
          case 1200:
            r2 = r4[40];
            if (!(r2 === r18)) { block = 1222; continue; }
            r2 = r4[41];
            if (!(r2 === r7)) { block = 1222; continue; }
            r14 = r4[42];
            block = 1264; continue;
          case 1222:
            r2 = r7.trim;
            r19 = Reflect.apply(r2, r7, []);
            r2 = !r19;
            if (!r19) { block = 1240; continue; }
            r2 = r18;
          case 1240:
            r0 = 40;
            r4[r0] = r18;
            r0 = 41;
            r4[r0] = r7;
            r0 = 42;
            r4[r0] = r2;
            r14 = r2;
          case 1264:
            r2 = r4[43];
            if (!(r2 === r18)) { block = 1303; continue; }
            r2 = r4[44];
            if (!(r2 === r17)) { block = 1303; continue; }
            r7 = r4[45];
            r2 = r12.white;
            if (!(r7 === r2)) { block = 1303; continue; }
            r7 = r4[46];
            block = 1481; continue;
          case 1303:
            r2 = r11[5];
            r21 = r2.jsx;
            if (r18) { block = 1393; continue; }
            r2 = r11[3];
            r19 = r2.default;
            r2 = {style: null, children: null};
            r20 = r11[6];
            r22 = r20.renamePrimaryText;
            r20 = [];
            r20[0] = r22;
            r22 = {color: null};
            r23 = r12.white;
            r22.color = r23;
            r20[1] = r22;
            r2.style = r20;
            r20 = "common.save";
            r20 = Reflect.apply(r17, r1, [r20]);
            r2.children = r20;
            r2 = Reflect.apply(r21, r1, [r19, r2]);
            block = 1444; continue;
          case 1393:
            r19 = r11[2];
            r20 = r19.ActivityIndicator;
            r19 = {color: null, size: "small"};
            r22 = r3[8];
            r22 = Reflect.apply(r10, r1, [r22]);
            r22 = r22.ink;
            r22 = r22.onDark;
            r19.color = r22;
            r2 = Reflect.apply(r21, r1, [r20, r19]);
          case 1444:
            r0 = 43;
            r4[r0] = r18;
            r0 = 44;
            r4[r0] = r17;
            r12 = r12.white;
            r0 = 45;
            r4[r0] = r12;
            r0 = 46;
            r4[r0] = r2;
            r7 = r2;
          case 1481:
            r2 = r4[47];
            if (!(r2 === r16)) { block = 1519; continue; }
            r2 = r4[48];
            if (!(r2 === r15)) { block = 1519; continue; }
            r2 = r4[49];
            if (!(r2 === r14)) { block = 1519; continue; }
            r2 = r4[50];
            if (!(r2 === r7)) { block = 1519; continue; }
            r12 = r4[51];
            block = 1608; continue;
          case 1519:
            r2 = r11[5];
            r18 = r2.jsx;
            r2 = r11[2];
            r17 = r2.TouchableOpacity;
            r2 = {style: null, disabled: null, onPress: null, children: null};
            r2.style = r15;
            r2.disabled = r14;
            r2.onPress = r16;
            r2.children = r7;
            r2 = Reflect.apply(r18, r1, [r17, r2]);
            r0 = 47;
            r4[r0] = r16;
            r0 = 48;
            r4[r0] = r15;
            r0 = 49;
            r4[r0] = r14;
            r0 = 50;
            r4[r0] = r7;
            r0 = 51;
            r4[r0] = r2;
            r12 = r2;
          case 1608:
            r2 = r4[52];
            if (!(r2 === r13)) { block = 1630; continue; }
            r2 = r4[53];
            if (!(r2 === r12)) { block = 1630; continue; }
            r7 = r4[54];
            block = 1714; continue;
          case 1630:
            r2 = r11[5];
            r15 = r2.jsxs;
            r2 = r11[2];
            r14 = r2.View;
            r2 = {style: null, children: null};
            r16 = r11[6];
            r16 = r16.renameActions;
            r2.style = r16;
            r16 = [];
            r16[0] = r13;
            r16[1] = r12;
            r2.children = r16;
            r2 = Reflect.apply(r15, r1, [r14, r2]);
            r0 = 52;
            r4[r0] = r13;
            r0 = 53;
            r4[r0] = r12;
            r0 = 54;
            r4[r0] = r2;
            r7 = r2;
          case 1714:
            r2 = r4[55];
            if (!(r2 === r9)) { block = 1760; continue; }
            r2 = r4[56];
            if (!(r2 === r8)) { block = 1760; continue; }
            r2 = r4[57];
            if (!(r2 === r7)) { block = 1760; continue; }
            r2 = r4[58];
            if (!(r2 === r6)) { block = 1760; continue; }
            r2 = r4[59];
            if (!(r2 === r5)) { block = 1760; continue; }
            r2 = r4[60];
            block = 1873; continue;
          case 1760:
            r11 = r11[5];
            r11 = r11.jsxs;
            r3 = r3[9];
            r3 = Reflect.apply(r10, r1, [r3]);
            r10 = r3.BottomMenuModal;
            r3 = {visible: null, title: null, onCancel: null, avoidKeyboard: true, children: null};
            r3.visible = r5;
            r3.title = r8;
            r3.onCancel = r9;
            r12 = [];
            r12[0] = r6;
            r12[1] = r7;
            r3.children = r12;
            r3 = Reflect.apply(r11, r1, [r10, r3]);
            r0 = 55;
            r4[r0] = r9;
            r0 = 56;
            r4[r0] = r8;
            r0 = 57;
            r4[r0] = r7;
            r0 = 58;
            r4[r0] = r6;
            r0 = 59;
            r4[r0] = r5;
            r0 = 60;
            r4[r0] = r3;
            r2 = r3;
          case 1873:
            return r2;
        }
      }
    }, env);
  }

  // F29812 · t4
  function make29812(env) {
    return H.capture(function t4() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r3 = r1[0];
      r2 = r3.trim;
      r2 = Reflect.apply(r2, r3, []);
      if (r2) {
        r2 = r1[2];
        if (!(r2)) {
          r1 = r1[1];
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2951(void 0);
};
