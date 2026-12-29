// Metro 2831 · ComposerHint
module.exports = function(H) {
  // F2832
  function make2832(env) {
    return H.capture(function module2831(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18456(scope);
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
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const value13 = {code: "(function ComposerHintTsx1(){let[progress]=this.__closure;return{opacity:progress.value,transform:[{translateY:(1-progress.value)*4}]};})"};
      scope[7] = value13;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value14 = {host: null, pill: null, text: null};
      const value15 = {position: "absolute", left: 0, right: 0, bottom: "100%", alignItems: "center", paddingBottom: 6};
      value14.host = value15;
      const value16 = {maxWidth: "100%", paddingVertical: 6, paddingHorizontal: 12, borderRadius: 12, borderCurve: "continuous", borderWidth: null};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value16.borderWidth = get_hairlineWidth;
      value14.pill = value16;
      const value17 = {fontSize: 12, lineHeight: 16};
      value14.text = value17;
      const value18 = Reflect.apply(get_create, get_StyleSheet, [value14]);
      scope[8] = value18;
      return void 0;
    }, env);
  }

  // F18456 · ComposerHint
  function make18456(env) {
    return H.capture(function ComposerHint() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r13 = H.scope(env);
            r5 = r9[0];
            r4 = r9[1];
            r6 = r4[7];
            r1 = void 0;
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.c;
            r0 = 21;
            r6 = Reflect.apply(r6, r1, [r0]);
            r7 = r4[8];
            r7 = Reflect.apply(r5, r1, [r7]);
            r7 = r7.useComposerHint;
            r16 = Reflect.apply(r7, r1, []);
            r13[0] = r16;
            r7 = r4[9];
            r7 = Reflect.apply(r5, r1, [r7]);
            r7 = r7.useReduceMotionPreference;
            r15 = Reflect.apply(r7, r1, []);
            r13[1] = r15;
            r4 = r4[10];
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.useTheme;
            r4 = Reflect.apply(r4, r1, []);
            r10 = r4.colors;
            r8 = r9[2];
            r5 = r8.useState;
            r4 = "";
            r5 = Reflect.apply(r5, r1, [r4]);
            r11 = r5;
            r4 = H.begin(r11);
            r5 = r11;
            step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
            r7 = r4;
            r2 = r7 === r1;
            r7 = void 0;
            if (r2) { block = 153; continue; }
            r7 = r5;
          case 153:
            r5 = void 0;
            if (r2) { block = 183; continue; }
            step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
            r12 = r4;
            r3 = r12 === r1;
            r5 = void 0;
            r2 = r3;
            if (r3) { block = 183; continue; }
            r5 = r11;
            r2 = r3;
          case 183:
            r13[2] = r5;
            if (r2) { block = 193; continue; }
            H.close(r4, false);
          case 193:
            r5 = r9[4];
            r4 = r5.useSharedValue;
            r0 = 0;
            r4 = Reflect.apply(r4, r1, [r0]);
            r13[3] = r4;
            r11 = r6[0];
            if (!(r11 === r16)) { block = 247; continue; }
            r11 = r6[1];
            if (!(r11 === r4)) { block = 247; continue; }
            r11 = r6[2];
            if (!(r11 === r15)) { block = 247; continue; }
            r12 = r6[3];
            r11 = r6[4];
            block = 306; continue;
          case 247:
            r13 = make29246(r13);
            r14 = [];
            r14[0] = r16;
            r14[1] = r4;
            r14[2] = r15;
            r6[r0] = r16;
            r0 = 1;
            r6[r0] = r4;
            r0 = 2;
            r6[r0] = r15;
            r0 = 3;
            r6[r0] = r13;
            r0 = 4;
            r6[r0] = r14;
            r11 = r14;
            r12 = r13;
          case 306:
            r8 = r8.useEffect;
            r8 = Reflect.apply(r8, r1, [r12, r11]);
            r8 = r5.useAnimatedStyle;
            r12 = r9[7];
            r11 = [];
            r11[0] = r12;
            r11[1] = r4;
            r4 = H.scope(null);
            r4[0] = r1;
            r14 = r11;
            r12 = H.begin(r14);
            r11 = r14;
            step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
            r11 = r12;
            r2 = r11 === r1;
            r11 = void 0;
            if (r2) { block = 377; continue; }
            r11 = r13;
          case 377:
            r13 = void 0;
            if (r2) { block = 407; continue; }
            step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
            r15 = r12;
            r3 = r15 === r1;
            r13 = void 0;
            r2 = r3;
            if (r3) { block = 407; continue; }
            r13 = r14;
            r2 = r3;
          case 407:
            r4[0] = r13;
            if (r2) { block = 417; continue; }
            H.close(r12, false);
          case 417:
            r4 = make35195(r4);
            r12 = [];
            r12[0] = r13;
            r4.__closure = r12;
            r0 = 2027378207613.0;
            r4.__workletHash = r0;
            r4.__initData = r11;
            r11 = Reflect.apply(r8, r1, [r4]);
            r4 = r6[5];
            if (!(r4 === r11)) { block = 477; continue; }
            r8 = r6[6];
            block = 516; continue;
          case 477:
            r4 = r9[8];
            r12 = r4.host;
            r4 = [];
            r4[0] = r12;
            r4[1] = r11;
            r0 = 5;
            r6[r0] = r11;
            r0 = 6;
            r6[r0] = r4;
            r8 = r4;
          case 516:
            r11 = r6[7];
            r4 = r10.border;
            if (!(r11 === r4)) { block = 549; continue; }
            r11 = r6[8];
            r4 = r10.menuBg;
            if (!(r11 === r4)) { block = 549; continue; }
            r11 = r6[9];
            block = 631; continue;
          case 549:
            r4 = r9[8];
            r12 = r4.pill;
            r4 = [];
            r4[0] = r12;
            r12 = {backgroundColor: null, borderColor: null};
            r13 = r10.menuBg;
            r12.backgroundColor = r13;
            r13 = r10.border;
            r12.borderColor = r13;
            r4[1] = r12;
            r12 = r10.border;
            r0 = 7;
            r6[r0] = r12;
            r12 = r10.menuBg;
            r0 = 8;
            r6[r0] = r12;
            r0 = 9;
            r6[r0] = r4;
            r11 = r4;
          case 631:
            r12 = r6[10];
            r4 = r10.warn;
            if (!(r12 === r4)) { block = 651; continue; }
            r12 = r6[11];
            block = 711; continue;
          case 651:
            r4 = r9[8];
            r13 = r4.text;
            r4 = [];
            r4[0] = r13;
            r13 = {color: null};
            r14 = r10.warn;
            r13.color = r14;
            r4[1] = r13;
            r10 = r10.warn;
            r0 = 10;
            r6[r0] = r10;
            r0 = 11;
            r6[r0] = r4;
            r12 = r4;
          case 711:
            r4 = r6[12];
            if (!(r4 === r12)) { block = 733; continue; }
            r4 = r6[13];
            if (!(r4 === r7)) { block = 733; continue; }
            r10 = r6[14];
            block = 795; continue;
          case 733:
            r4 = r9[6];
            r14 = r4.jsx;
            r4 = r9[5];
            r13 = r4.default;
            r4 = {style: null, children: null};
            r4.style = r12;
            r4.children = r7;
            r4 = Reflect.apply(r14, r1, [r13, r4]);
            r0 = 12;
            r6[r0] = r12;
            r0 = 13;
            r6[r0] = r7;
            r0 = 14;
            r6[r0] = r4;
            r10 = r4;
          case 795:
            r4 = r6[15];
            if (!(r4 === r11)) { block = 817; continue; }
            r4 = r6[16];
            if (!(r4 === r10)) { block = 817; continue; }
            r7 = r6[17];
            block = 879; continue;
          case 817:
            r4 = r9[6];
            r13 = r4.jsx;
            r4 = r9[3];
            r12 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r11;
            r4.children = r10;
            r4 = Reflect.apply(r13, r1, [r12, r4]);
            r0 = 15;
            r6[r0] = r11;
            r0 = 16;
            r6[r0] = r10;
            r0 = 17;
            r6[r0] = r4;
            r7 = r4;
          case 879:
            r4 = r6[18];
            if (!(r4 === r8)) { block = 901; continue; }
            r4 = r6[19];
            if (!(r4 === r7)) { block = 901; continue; }
            r4 = r6[20];
            block = 968; continue;
          case 901:
            r9 = r9[6];
            r10 = r9.jsx;
            r5 = r5.default;
            r9 = r5.View;
            r5 = {pointerEvents: "none", style: null, children: null};
            r5.style = r8;
            r5.children = r7;
            r5 = Reflect.apply(r10, r1, [r9, r5]);
            r0 = 18;
            r6[r0] = r8;
            r0 = 19;
            r6[r0] = r7;
            r0 = 20;
            r6[r0] = r5;
            r4 = r5;
          case 968:
            return r4;
        }
      }
    }, env);
  }

  // F29246 · t0
  function make29246(env) {
    return H.capture(function t0() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = env;
      r7 = r4[0];
      if (r7) {
        r6 = r4[2];
        r5 = r7.text;
        r3 = void 0;
        r5 = Reflect.apply(r6, r3, [r5]);
      }
      r5 = r4[3];
      r6 = env.p;
      r6 = r6[4];
      r6 = r6.withTiming;
      r1 = 0;
      if (r7) {
        r1 = 1;
      }
      r4 = r4[1];
      r3 = false;
      r0 = 0;
      if (!(!(r4 === r3))) {
        r0 = 140;
      }
      r4 = {duration: null};
      r4.duration = r0;
      r3 = void 0;
      r4 = Reflect.apply(r6, r3, [r1, r4]);
      r5.value = r4;
      return r3;
    }, env);
  }

  // F35195 · ComposerHintTsx1
  function make35195(env) {
    return H.capture(function ComposerHintTsx1() {
      const value = {opacity: null, transform: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.opacity = get_value;
      const value3 = {translateY: null};
      const get_value2 = value2.value;
      const value4 = 1 - get_value2;
      const value5 = value4 * 4;
      value3.translateY = value5;
      const value6 = [];
      value6[0] = value3;
      value.transform = value6;
      return value;
    }, env);
  }

  return make2832(void 0);
};
