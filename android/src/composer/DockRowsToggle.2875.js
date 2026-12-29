// Metro 2875 · DockRowsToggle
module.exports = function(H) {
  // F2876
  function make2876(env) {
    return H.capture(function module2875(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18617(scope);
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
      const value8 = dependencies[4];
      const imported6 = metroRequire(value8);
      scope[3] = imported6;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value9 = {btn: null};
      const value10 = {width: 34, height: 34, borderRadius: 17, borderCurve: "continuous", borderWidth: null, alignItems: "center", justifyContent: "center", shadowColor: null, shadowOpacity: 0.3, shadowRadius: 6, shadowOffset: null, elevation: 11};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value10.borderWidth = get_hairlineWidth;
      const value11 = dependencies[12];
      const imported7 = metroRequire(value11);
      const get_ink = imported7.ink;
      const get_shadow = get_ink.shadow;
      value10.shadowColor = get_shadow;
      const value12 = {width: 0, height: 2};
      value10.shadowOffset = value12;
      value9.btn = value10;
      const value13 = Reflect.apply(get_create, get_StyleSheet, [value9]);
      scope[4] = value13;
      return void 0;
    }, env);
  }

  // F18617 · DockRowsToggle
  function make18617(env) {
    return H.capture(function DockRowsToggle(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r13 = r4[0];
            r12 = r4[1];
            r3 = r12[5];
            r1 = void 0;
            r3 = Reflect.apply(r13, r1, [r3]);
            r3 = r3.c;
            r0 = 20;
            r5 = Reflect.apply(r3, r1, [r0]);
            r3 = arg1;
            r11 = r3.shadowOff;
            r3 = r12[6];
            r3 = Reflect.apply(r13, r1, [r3]);
            r3 = r3.useT;
            r10 = Reflect.apply(r3, r1, []);
            r3 = r12[7];
            r3 = Reflect.apply(r13, r1, [r3]);
            r3 = r3.useDockRowsVisible;
            r3 = Reflect.apply(r3, r1, []);
            r6 = r12[8];
            r6 = Reflect.apply(r13, r1, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r1, []);
            r6 = r6.colors;
            r8 = r5[0];
            r7 = r6.border;
            if (!(r8 === r7)) { block = 136; continue; }
            r8 = r5[1];
            r7 = r6.surface;
            if (!(r8 === r7)) { block = 136; continue; }
            r9 = r5[2];
            block = 193; continue;
          case 136:
            r7 = {backgroundColor: null, borderColor: null};
            r8 = r6.surface;
            r7.backgroundColor = r8;
            r8 = r6.border;
            r7.borderColor = r8;
            r8 = r6.border;
            r0 = 0;
            r5[r0] = r8;
            r8 = r6.surface;
            r0 = 1;
            r5[r0] = r8;
            r0 = 2;
            r5[r0] = r7;
            r9 = r7;
          case 193:
            r7 = r5[3];
            if (!(r7 === r11)) { block = 215; continue; }
            r7 = r5[4];
            if (!(r7 === r9)) { block = 215; continue; }
            r8 = r5[5];
            block = 265; continue;
          case 215:
            r7 = r4[4];
            r14 = r7.btn;
            r7 = [];
            r7[0] = r14;
            r7[1] = r9;
            r7[2] = r11;
            r0 = 3;
            r5[r0] = r11;
            r0 = 4;
            r5[r0] = r9;
            r0 = 5;
            r5[r0] = r7;
            r8 = r7;
          case 265:
            r9 = r5[6];
            r7 = globalThis;
            r14 = H.globalValue("Symbol");
            r11 = r14.for;
            r7 = "react.memo_cache_sentinel";
            r7 = Reflect.apply(r11, r14, [r7]);
            if (r9 === r7) { block = 301; continue; }
            r11 = r5[6];
            block = 321; continue;
          case 301:
            r7 = {top: 10, bottom: 10, left: 10, right: 10};
            r0 = 6;
            r5[r0] = r7;
            r11 = r7;
          case 321:
            r7 = r5[7];
            if (!(r7 === r10)) { block = 343; continue; }
            r7 = r5[8];
            if (!(r7 === r3)) { block = 343; continue; }
            r7 = r5[9];
            block = 390; continue;
          case 343:
            if (r3) { block = 357; continue; }
            r9 = "misc.dockRows.show";
            r9 = Reflect.apply(r10, r1, [r9]);
            block = 366; continue;
          case 357:
            r14 = "misc.dockRows.hide";
            r9 = Reflect.apply(r10, r1, [r14]);
          case 366:
            r0 = 7;
            r5[r0] = r10;
            r0 = 8;
            r5[r0] = r3;
            r0 = 9;
            r5[r0] = r9;
            r7 = r9;
          case 390:
            r10 = "hidden";
            if (!r3) { block = 401; continue; }
            r10 = "shown";
          case 401:
            r2 = !r3;
            r3 = r5[10];
            if (!(r3 === r2)) { block = 431; continue; }
            r9 = r5[11];
            r3 = r6.text;
            if (!(r9 === r3)) { block = 431; continue; }
            r9 = r5[12];
            block = 513; continue;
          case 431:
            r3 = r4[3];
            r15 = r3.jsx;
            r3 = r12[9];
            r3 = Reflect.apply(r13, r1, [r3]);
            r14 = r3.IconDockRowsOutline18;
            r3 = {size: 18, color: null, hidden: null};
            r16 = r6.text;
            r3.color = r16;
            r3.hidden = r2;
            r3 = Reflect.apply(r15, r1, [r14, r3]);
            r0 = 10;
            r5[r0] = r2;
            r6 = r6.text;
            r0 = 11;
            r5[r0] = r6;
            r0 = 12;
            r5[r0] = r3;
            r9 = r3;
          case 513:
            r3 = r5[13];
            if (!(r3 === r10)) { block = 535; continue; }
            r3 = r5[14];
            if (!(r3 === r9)) { block = 535; continue; }
            r6 = r5[15];
            block = 603; continue;
          case 535:
            r3 = r4[3];
            r15 = r3.jsx;
            r3 = r12[10];
            r3 = Reflect.apply(r13, r1, [r3]);
            r14 = r3.SpringSwap;
            r3 = {token: null, children: null};
            r3.token = r10;
            r3.children = r9;
            r3 = Reflect.apply(r15, r1, [r14, r3]);
            r0 = 13;
            r5[r0] = r10;
            r0 = 14;
            r5[r0] = r9;
            r0 = 15;
            r5[r0] = r3;
            r6 = r3;
          case 603:
            r3 = r5[16];
            if (!(r3 === r8)) { block = 633; continue; }
            r3 = r5[17];
            if (!(r3 === r7)) { block = 633; continue; }
            r3 = r5[18];
            if (!(r3 === r6)) { block = 633; continue; }
            r3 = r5[19];
            block = 733; continue;
          case 633:
            r9 = r4[3];
            r10 = r9.jsx;
            r4 = r4[2];
            r9 = r4.default;
            r4 = {style: null, onPress: null, activeOpacity: 0.6, hitSlop: null, accessibilityRole: "button", accessibilityLabel: null, children: null};
            r4.style = r8;
            r12 = r12[11];
            r12 = Reflect.apply(r13, r1, [r12]);
            r12 = r12.toggleDockRowsVisible;
            r4.onPress = r12;
            r4.hitSlop = r11;
            r4.accessibilityLabel = r7;
            r4.children = r6;
            r4 = Reflect.apply(r10, r1, [r9, r4]);
            r0 = 16;
            r5[r0] = r8;
            r0 = 17;
            r5[r0] = r7;
            r0 = 18;
            r5[r0] = r6;
            r0 = 19;
            r5[r0] = r4;
            r3 = r4;
          case 733:
            return r3;
        }
      }
    }, env);
  }

  return make2876(void 0);
};
