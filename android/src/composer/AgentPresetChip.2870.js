// Metro 2870 · AgentPresetChip
module.exports = function(H) {
  // F2871
  function make2871(env) {
    return H.capture(function module2870(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.AgentPresetMenu = make18597(scope);
      exports.default = make18596(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      Reflect.apply(get_default2, imported3, [imported4]);
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = dependencies[0];
      const imported6 = metroRequire(value8);
      const get_default3 = imported6.default;
      const value9 = dependencies[4];
      const imported7 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[3] = value10;
      const value11 = dependencies[0];
      const imported8 = metroRequire(value11);
      const get_default4 = imported8.default;
      const value12 = dependencies[5];
      const imported9 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[4] = value13;
      const value14 = dependencies[6];
      const imported10 = metroRequire(value14);
      scope[5] = imported10;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value15 = {chip: null, label: null, chevronOpen: null};
      const value16 = {flexDirection: "row", alignItems: "center", gap: 4, height: 28, paddingHorizontal: 10, borderRadius: 999, borderWidth: null, maxWidth: 240};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value16.borderWidth = get_hairlineWidth;
      value15.chip = value16;
      const value17 = {fontSize: 13, fontWeight: "500", lineHeight: 20, flexShrink: 1, minWidth: 0};
      value15.label = value17;
      const value18 = {transform: null};
      const value19 = [];
      const value20 = {rotate: "180deg"};
      value19[0] = value20;
      value18.transform = value19;
      value15.chevronOpen = value18;
      const value21 = Reflect.apply(get_create, get_StyleSheet, [value15]);
      scope[6] = value21;
      return void 0;
    }, env);
  }

  // F18596 · AgentPresetChip
  function make18596(env) {
    return H.capture(function AgentPresetChip(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r7 = arg1;
            r15 = r5[0];
            r4 = r5[1];
            r6 = r4[7];
            r2 = void 0;
            r6 = Reflect.apply(r15, r2, [r6]);
            r6 = r6.c;
            r0 = 29;
            r6 = Reflect.apply(r6, r2, [r0]);
            r18 = r7.label;
            r8 = r7.open;
            r9 = r7.onOpen;
            r13 = r7.accessibilityHint;
            r14 = r7.style;
            r7 = r4[8];
            r7 = Reflect.apply(r15, r2, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r2, []);
            r16 = r7.colors;
            r7 = r4[9];
            r7 = Reflect.apply(r15, r2, [r7]);
            r7 = r7.useT;
            r10 = Reflect.apply(r7, r2, []);
            r7 = r4[10];
            r7 = Reflect.apply(r15, r2, [r7]);
            r7 = r7.useComposerMenuAnchor;
            r7 = Reflect.apply(r7, r2, [r9]);
            if (r18) { block = 134; continue; }
            r3 = null;
            return r3;
          case 134:
            r11 = r6[0];
            r9 = r16.border;
            if (!(r11 === r9)) { block = 167; continue; }
            r11 = r6[1];
            r9 = r16.inputBg;
            if (!(r11 === r9)) { block = 167; continue; }
            r11 = r6[2];
            block = 226; continue;
          case 167:
            r9 = {backgroundColor: null, borderColor: null};
            r12 = r16.inputBg;
            r9.backgroundColor = r12;
            r12 = r16.border;
            r9.borderColor = r12;
            r12 = r16.border;
            r0 = 0;
            r6[r0] = r12;
            r12 = r16.inputBg;
            r0 = 1;
            r6[r0] = r12;
            r0 = 2;
            r6[r0] = r9;
            r11 = r9;
          case 226:
            r9 = r6[3];
            if (!(r9 === r14)) { block = 248; continue; }
            r9 = r6[4];
            if (!(r9 === r11)) { block = 248; continue; }
            r12 = r6[5];
            block = 298; continue;
          case 248:
            r9 = r5[6];
            r17 = r9.chip;
            r9 = [];
            r9[0] = r17;
            r9[1] = r11;
            r9[2] = r14;
            r0 = 3;
            r6[r0] = r14;
            r0 = 4;
            r6[r0] = r11;
            r0 = 5;
            r6[r0] = r9;
            r12 = r9;
          case 298:
            r9 = r6[6];
            if (!(r9 === r18)) { block = 320; continue; }
            r9 = r6[7];
            if (!(r9 === r10)) { block = 320; continue; }
            r11 = r6[8];
            block = 364; continue;
          case 320:
            r14 = {name: null};
            r14.name = r18;
            r9 = "chat.preset.chipA11y";
            r9 = Reflect.apply(r10, r2, [r9, r14]);
            r0 = 6;
            r6[r0] = r18;
            r0 = 7;
            r6[r0] = r10;
            r0 = 8;
            r6[r0] = r9;
            r11 = r9;
          case 364:
            r9 = r6[9];
            if (!(r9 === r8)) { block = 378; continue; }
            r10 = r6[10];
            block = 405; continue;
          case 378:
            r9 = {expanded: null};
            r9.expanded = r8;
            r0 = 9;
            r6[r0] = r8;
            r0 = 10;
            r6[r0] = r9;
            r10 = r9;
          case 405:
            r14 = r6[11];
            r9 = r16.textSecondary;
            if (!(r14 === r9)) { block = 424; continue; }
            r17 = r6[12];
            block = 482; continue;
          case 424:
            r9 = r5[6];
            r14 = r9.label;
            r9 = [];
            r9[0] = r14;
            r14 = {color: null};
            r19 = r16.textSecondary;
            r14.color = r19;
            r9[1] = r14;
            r14 = r16.textSecondary;
            r0 = 11;
            r6[r0] = r14;
            r0 = 12;
            r6[r0] = r9;
            r17 = r9;
          case 482:
            r9 = r6[13];
            if (!(r9 === r18)) { block = 504; continue; }
            r9 = r6[14];
            if (!(r9 === r17)) { block = 504; continue; }
            r9 = r6[15];
            block = 570; continue;
          case 504:
            r14 = r5[5];
            r20 = r14.jsx;
            r14 = r5[3];
            r19 = r14.default;
            r14 = {style: null, numberOfLines: 1, ellipsizeMode: "tail", children: null};
            r14.style = r17;
            r14.children = r18;
            r14 = Reflect.apply(r20, r2, [r19, r14]);
            r0 = 13;
            r6[r0] = r18;
            r0 = 14;
            r6[r0] = r17;
            r0 = 15;
            r6[r0] = r14;
            r9 = r14;
          case 570:
            r1 = 0;
            if (!r8) { block = 578; continue; }
            r1 = 180;
          case 578:
            r14 = r6[16];
            r8 = r16.textMuted;
            if (!(r14 === r8)) { block = 597; continue; }
            r14 = r6[17];
            block = 664; continue;
          case 597:
            r8 = r5[5];
            r18 = r8.jsx;
            r8 = r4[11];
            r8 = Reflect.apply(r15, r2, [r8]);
            r17 = r8.IconChevronDownOutline14;
            r8 = {size: 12, color: null};
            r19 = r16.textMuted;
            r8.color = r19;
            r8 = Reflect.apply(r18, r2, [r17, r8]);
            r16 = r16.textMuted;
            r0 = 16;
            r6[r0] = r16;
            r0 = 17;
            r6[r0] = r8;
            r14 = r8;
          case 664:
            r8 = r6[18];
            if (!(r8 === r1)) { block = 686; continue; }
            r8 = r6[19];
            if (!(r8 === r14)) { block = 686; continue; }
            r8 = r6[20];
            block = 754; continue;
          case 686:
            r16 = r5[5];
            r16 = r16.jsx;
            r4 = r4[12];
            r4 = Reflect.apply(r15, r2, [r4]);
            r15 = r4.SpringRotate;
            r4 = {degrees: null, children: null};
            r4.degrees = r1;
            r4.children = r14;
            r4 = Reflect.apply(r16, r2, [r15, r4]);
            r0 = 18;
            r6[r0] = r1;
            r0 = 19;
            r6[r0] = r14;
            r0 = 20;
            r6[r0] = r4;
            r8 = r4;
          case 754:
            r4 = r6[21];
            if (!(r4 === r13)) { block = 819; continue; }
            r4 = r6[22];
            if (!(r4 === r12)) { block = 819; continue; }
            r4 = r6[23];
            if (!(r4 === r11)) { block = 819; continue; }
            r4 = r6[24];
            if (!(r4 === r10)) { block = 819; continue; }
            r4 = r6[25];
            if (!(r4 === r9)) { block = 819; continue; }
            r4 = r6[26];
            if (!(r4 === r8)) { block = 819; continue; }
            r4 = r6[27];
            if (!(r4 === r7)) { block = 819; continue; }
            r4 = r6[28];
            block = 966; continue;
          case 819:
            r14 = r5[5];
            r15 = r14.jsxs;
            r5 = r5[2];
            r14 = r5.default;
            r5 = {};
            r22 = r5;
            r21 = r7;
            r16 = H.spread(r22, r21);
            H.own(r5, "style", r12);
            r16 = "button";
            H.own(r5, "accessibilityRole", r16);
            H.own(r5, "accessibilityLabel", r11);
            H.own(r5, "accessibilityHint", r13);
            H.own(r5, "accessibilityState", r10);
            r16 = [];
            r16[0] = r9;
            r16[1] = r8;
            H.own(r5, "children", r16);
            r5 = Reflect.apply(r15, r2, [r14, r5]);
            r0 = 21;
            r6[r0] = r13;
            r0 = 22;
            r6[r0] = r12;
            r0 = 23;
            r6[r0] = r11;
            r0 = 24;
            r6[r0] = r10;
            r0 = 25;
            r6[r0] = r9;
            r0 = 26;
            r6[r0] = r8;
            r0 = 27;
            r6[r0] = r7;
            r0 = 28;
            r6[r0] = r5;
            r4 = r5;
          case 966:
            return r4;
        }
      }
    }, env);
  }

  // F18597 · AgentPresetMenu
  function make18597(env) {
    return H.capture(function AgentPresetMenu(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r7 = arg1;
            r6 = r3[0];
            r5 = r3[1];
            r4 = r5[7];
            r1 = void 0;
            r4 = Reflect.apply(r6, r1, [r4]);
            r4 = r4.c;
            r0 = 16;
            r4 = Reflect.apply(r4, r1, [r0]);
            r8 = r7.anchor;
            r11 = r7.options;
            r10 = r7.selectedId;
            r2[0] = r10;
            r12 = r7.onPick;
            r2[1] = r12;
            r7 = r7.onClose;
            r5 = r5[9];
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.useT;
            r9 = Reflect.apply(r5, r1, []);
            r2[2] = r9;
            r5 = r4[0];
            if (!(r5 === r9)) { block = 115; continue; }
            r6 = r4[1];
            block = 140; continue;
          case 115:
            r5 = "chat.preset.title";
            r5 = Reflect.apply(r9, r1, [r5]);
            r0 = 0;
            r4[r0] = r9;
            r0 = 1;
            r4[r0] = r5;
            r6 = r5;
          case 140:
            r5 = r4[2];
            if (!(r5 === r12)) { block = 178; continue; }
            r5 = r4[3];
            if (!(r5 === r11)) { block = 178; continue; }
            r5 = r4[4];
            if (!(r5 === r10)) { block = 178; continue; }
            r5 = r4[5];
            if (!(r5 === r9)) { block = 178; continue; }
            r5 = r4[6];
            block = 292; continue;
          case 178:
            r13 = r4[7];
            if (!(r13 === r12)) { block = 208; continue; }
            r13 = r4[8];
            if (!(r13 === r10)) { block = 208; continue; }
            r13 = r4[9];
            if (!(r13 === r9)) { block = 208; continue; }
            r13 = r4[10];
            block = 244; continue;
          case 208:
            r2 = make29396(r2);
            r0 = 7;
            r4[r0] = r12;
            r0 = 8;
            r4[r0] = r10;
            r0 = 9;
            r4[r0] = r9;
            r0 = 10;
            r4[r0] = r2;
            r13 = r2;
          case 244:
            r2 = r11.map;
            r2 = Reflect.apply(r2, r11, [r13]);
            r0 = 2;
            r4[r0] = r12;
            r0 = 3;
            r4[r0] = r11;
            r0 = 4;
            r4[r0] = r10;
            r0 = 5;
            r4[r0] = r9;
            r0 = 6;
            r4[r0] = r2;
            r5 = r2;
          case 292:
            r2 = r4[11];
            if (!(r2 === r8)) { block = 330; continue; }
            r2 = r4[12];
            if (!(r2 === r7)) { block = 330; continue; }
            r2 = r4[13];
            if (!(r2 === r6)) { block = 330; continue; }
            r2 = r4[14];
            if (!(r2 === r5)) { block = 330; continue; }
            r2 = r4[15];
            block = 418; continue;
          case 330:
            r9 = r3[5];
            r10 = r9.jsx;
            r3 = r3[4];
            r9 = r3.default;
            r3 = {anchor: null, title: null, onClose: null, options: null};
            r3.anchor = r8;
            r3.title = r6;
            r3.onClose = r7;
            r3.options = r5;
            r3 = Reflect.apply(r10, r1, [r9, r3]);
            r0 = 11;
            r4[r0] = r8;
            r0 = 12;
            r4[r0] = r7;
            r0 = 13;
            r4[r0] = r6;
            r0 = 14;
            r4[r0] = r5;
            r0 = 15;
            r4[r0] = r3;
            r2 = r3;
          case 418:
            return r2;
        }
      }
    }, env);
  }

  // F29396 · _t
  function make29396(env) {
    return H.capture(function _t(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r1 = {key: null, label: null, selected: null, badge: null, description: null, singleLine: true, onPress: null};
      r4 = r3.id;
      r1.key = r4;
      r4 = r3.label;
      r1.label = r4;
      r6 = r3.id;
      r4 = r5[0];
      r0 = r6 === r4;
      r1.selected = r0;
      r6 = r3.custom;
      r0 = void 0;
      r4 = void 0;
      if (r6) {
        r6 = env.p;
        r7 = r6[0];
        r6 = r6[1];
        r6 = r6[13];
        r6 = Reflect.apply(r7, r0, [r6]);
        r6 = r6.agentPresetCustomBadge;
        r5 = r5[2];
        r4 = Reflect.apply(r6, r0, [r5]);
      }
      r1.badge = r4;
      r3 = r3.description;
      r1.description = r3;
      r2 = make35259(r2);
      r1.onPress = r2;
      return r1;
    }, env);
  }

  // F35259 · onPress
  function make35259(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[1];
      const value2 = env[0];
      const get_id = value2.id;
      return value(get_id);
    }, env);
  }

  return make2871(void 0);
};
