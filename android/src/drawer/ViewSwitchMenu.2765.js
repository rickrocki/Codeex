// Metro 2765 · ViewSwitchMenu
module.exports = function(H) {
  // F2766
  function make2766(env) {
    return H.capture(function module2765(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ViewSwitchMenu = make18252(scope);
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
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[5];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const value13 = [];
      const value14 = ["workspaces", "drawer.view.workspaces"];
      value13[0] = value14;
      const value15 = ["archived", "drawer.view.archived"];
      value13[1] = value15;
      scope[7] = value13;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value16 = {root: null, separator: null, item: null, itemText: null};
      const value17 = {flexDirection: "row", alignItems: "center", alignSelf: "center", flexShrink: 1, minWidth: 0};
      value16.root = value17;
      const value18 = {width: 1, height: 18, marginHorizontal: 10, opacity: 0.55};
      value16.separator = value18;
      const value19 = {justifyContent: "center", paddingHorizontal: 4, paddingVertical: 4, borderRadius: 6, flexShrink: 1, minWidth: 0};
      value16.item = value19;
      const value20 = {fontSize: 14, lineHeight: 24, flexShrink: 1};
      value16.itemText = value20;
      const value21 = Reflect.apply(get_create, get_StyleSheet, [value16]);
      scope[8] = value21;
      return void 0;
    }, env);
  }

  // F18252 · ViewSwitchMenu
  function make18252(env) {
    return H.capture(function ViewSwitchMenu(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r2 = H.scope(env);
            r6 = arg1;
            r5 = r9[0];
            r3 = r9[1];
            r4 = r3[6];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 12;
            r4 = Reflect.apply(r4, r1, [r0]);
            r12 = r6.archivedView;
            r2[0] = r12;
            r8 = r6.onToggleArchivedView;
            r2[1] = r8;
            r11 = r6.colors;
            r10 = H.pilot.codeexAppearance;
            r11 = Reflect.apply(r10, r1, [r11]);
            r2[2] = r11;
            r10 = r6.hover;
            r2[3] = r10;
            r6 = r6.sessionsMode;
            r7 = false;
            if (r6 === r1) { block = 105; continue; }
            r7 = r6;
          case 105:
            r2[4] = r7;
            r3 = r3[7];
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.useT;
            r3 = Reflect.apply(r3, r1, []);
            r2[5] = r3;
            r5 = r4[0];
            if (!(r5 === r3)) { block = 145; continue; }
            r6 = r4[1];
            block = 170; continue;
          case 145:
            r5 = "Deepseek / Codex";
            r5 = r5;
            r0 = 0;
            r4[r0] = r3;
            r0 = 1;
            r4[r0] = r5;
            r6 = r5;
          case 170:
            r5 = r4[2];
            if (!(r5 === r12)) { block = 224; continue; }
            r5 = r4[3];
            if (!(r5 === r11)) { block = 224; continue; }
            r5 = r4[4];
            if (!(r5 === r10)) { block = 224; continue; }
            r5 = r4[5];
            if (!(r5 === r8)) { block = 224; continue; }
            r5 = r4[6];
            if (!(r5 === r7)) { block = 224; continue; }
            r5 = r4[7];
            if (!(r5 === r3)) { block = 224; continue; }
            r5 = r4[8];
            block = 295; continue;
          case 224:
            r14 = r9[7];
            r13 = r14.map;
            r2 = make28927(r2);
            r2 = Reflect.apply(r13, r14, [r2]);
            r0 = 2;
            r4[r0] = r12;
            r0 = 3;
            r4[r0] = r11;
            r0 = 4;
            r4[r0] = r10;
            r0 = 5;
            r4[r0] = r8;
            r0 = 6;
            r4[r0] = r7;
            r0 = 7;
            r4[r0] = r3;
            r0 = 8;
            r4[r0] = r2;
            r5 = r2;
          case 295:
            r2 = r4[9];
            if (!(r2 === r6)) { block = 317; continue; }
            r2 = r4[10];
            if (!(r2 === r5)) { block = 317; continue; }
            r2 = r4[11];
            block = 408; continue;
          case 317:
            r3 = r9[6];
            r8 = r3.jsx;
            r3 = r9[3];
            r7 = r3.View;
            r3 = {style: null, accessibilityRole: "tablist", accessibilityLabel: null, children: null};
            r9 = r9[8];
            r9 = r9.root;
            r2 = H.pilot.codeexSegmentTrack;
            r9 = Reflect.apply(r2, r1, [r9, r11]);
            r3.style = r9;
            r3.accessibilityLabel = r6;
            r3.children = r5;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 9;
            r4[r0] = r6;
            r0 = 10;
            r4[r0] = r5;
            r0 = 11;
            r4[r0] = r3;
            r2 = r3;
          case 408:
            return r2;
        }
      }
    }, env);
  }

  // F28927
  function make28927(env) {
    return H.capture(function fn28927(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      r5 = arg1;
      r4 = H.begin(r5);
      r6 = r5;
      step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
      r7 = r4;
      r2 = void 0;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r6;
      }
      r6 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
        r8 = r4;
        r3 = r8 === r2;
        r6 = void 0;
        r1 = r3;
        if (!(r3)) {
          r6 = r5;
          r1 = r3;
        }
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = env;
      r5 = "workspaces";
      r15 = "Codex";
      if (!(!(r7 === r5))) {
        r15 = "Deepseek";
      }
      r7 = r7;
      r7 = r7;
      r7 = r7;
      r7 = r7;
      r7 = r7;
      r2 = void 0;
      r2 = void 0;
      r5 = "archived";
      if (!(r7 === r5)) {
        r5 = r4[0];
        r12 = !r5;
      } else {
        r12 = r4[0];
      }
      r14 = H.scope(env);
      r14[0] = r12;
      r16 = env.p;
      r13 = r16[6];
      r6 = r13.jsxs;
      r5 = r16[2];
      r5 = r5.default;
      r5 = r5.Fragment;
      r8 = [];
      r11 = r13.jsx;
      r9 = r16[4];
      r10 = r9.default;
      r9 = {accessibilityRole: "button", accessibilityLabel: null, accessibilityState: null, feedbackDisabled: null, style: null, onPress: null, children: null};
      r9.accessibilityLabel = r15;
      r17 = {selected: null};
      r17.selected = r12;
      r9.accessibilityState = r17;
      r17 = r12;
      if (!(r17)) {
        r18 = r4[1];
        r17 = !r18;
      }
      r9.feedbackDisabled = r17;
      r17 = H.pilot.codeexSegmentButton;
      r17 = Reflect.apply(r17, r2, []);
      r9.style = r17;
      r14 = make35078(r14);
      r9.onPress = r14;
      r14 = r13.jsx;
      r13 = r16[5];
      r13 = r13.default;
      r16 = r16[8];
      r17 = r16.itemText;
      r16 = [];
      r16[0] = r17;
      r4 = r4[2];
      r17 = H.pilot.codeexTab;
      r17 = Reflect.apply(r17, r2, [r12, r4]);
      r4 = {children: null};
      r12 = {numberOfLines: 1, style: null, children: null};
      r16[1] = r17;
      r12.style = r16;
      r12.children = r15;
      r12 = Reflect.apply(r14, r2, [r13, r12]);
      r9.children = r12;
      r9 = Reflect.apply(r11, r2, [r10, r9]);
      r16 = "archived";
      if (!(!(r7 === r16))) {
        r16 = env;
        r16 = r16[2];
        r17 = H.pilot.codeexComputerTab;
        r9 = Reflect.apply(r17, r2, [r9, r16]);
      }
      r8[0] = r9;
      r4.children = r8;
      r4 = Reflect.apply(r6, r2, [r5, r4, r7]);
      return r4;
    }, env);
  }

  // F35077 · style
  function make35077(env) {
    return H.capture(function style(arg1) {
      var r0, r1, r2, r3;
      r0 = arg1;
      r1 = r0.pressed;
      r0 = env.p;
      r0 = r0[8];
      r2 = r0.item;
      r0 = [];
      r0[0] = r2;
      if (r1) {
        r3 = env;
        r2 = {backgroundColor: null};
        r3 = r3[3];
        r2.backgroundColor = r3;
        r1 = r2;
      }
      r0[1] = r1;
      return r0;
    }, env);
  }

  // F35078 · onPress
  function make35078(env) {
    return H.capture(function onPress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r1 = env;
      r1 = r1[0];
      if (!(r1)) {
        r1 = env.p;
        r1 = r1[1];
        r0 = null;
        if (!(r1 == r0)) {
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, []);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2766(void 0);
};
