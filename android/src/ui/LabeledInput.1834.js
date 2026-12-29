// Metro 1834 · LabeledInput
module.exports = function(H) {
  // F1835
  function make1835(env) {
    return H.capture(function module1834(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make12707(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[2];
      const imported4 = metroRequire(value5);
      const value6 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[2] = value6;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      scope[3] = imported5;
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
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value12 = {wrap: null, label: null, input: null};
      const value13 = {};
      value12.wrap = value13;
      const value14 = {fontSize: 13, marginBottom: 6, marginTop: 12};
      value12.label = value14;
      const value15 = {borderRadius: 10, paddingHorizontal: 12, paddingVertical: 11, fontSize: 15};
      value12.input = value15;
      const value16 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      scope[6] = value16;
      return void 0;
    }, env);
  }

  // F12707 · LabeledInput
  function make12707(env) {
    return H.capture(function LabeledInput(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r19 = arg1;
            r7 = r4[0];
            r3 = r4[1];
            r5 = r3[6];
            r1 = void 0;
            r5 = Reflect.apply(r7, r1, [r5]);
            r5 = r5.c;
            r0 = 26;
            r5 = Reflect.apply(r5, r1, [r0]);
            r6 = r5[0];
            if (!(r6 === r19)) { block = 72; continue; }
            r13 = r5[1];
            r6 = r5[2];
            r11 = r5[3];
            r10 = r5[4];
            r14 = r5[5];
            r9 = r5[6];
            block = 187; continue;
          case 72:
            r17 = r19.label;
            r8 = r19.children;
            r12 = r19.containerStyle;
            r16 = r19.inputStyle;
            r18 = r19.style;
            r23 = {};
            r2 = null;
            r21 = Object.setPrototypeOf({label: 0, children: 0, containerStyle: 0, inputStyle: 0, style: 0}, r2);
            r22 = r19;
            r15 = H.spread(r23, r22, r21);
            r0 = 0;
            r5[r0] = r19;
            r0 = 1;
            r5[r0] = r8;
            r0 = 2;
            r5[r0] = r12;
            r0 = 3;
            r5[r0] = r15;
            r0 = 4;
            r5[r0] = r16;
            r0 = 5;
            r5[r0] = r17;
            r0 = 6;
            r5[r0] = r18;
            r9 = r18;
            r14 = r17;
            r10 = r16;
            r11 = r15;
            r6 = r12;
            r13 = r8;
          case 187:
            r3 = r3[7];
            r3 = Reflect.apply(r7, r1, [r3]);
            r3 = r3.useTheme;
            r3 = Reflect.apply(r3, r1, []);
            r12 = r3.colors;
            r3 = r5[7];
            if (!(r3 === r6)) { block = 224; continue; }
            r8 = r5[8];
            block = 263; continue;
          case 224:
            r3 = r4[6];
            r7 = r3.wrap;
            r3 = [];
            r3[0] = r7;
            r3[1] = r6;
            r0 = 7;
            r5[r0] = r6;
            r0 = 8;
            r5[r0] = r3;
            r8 = r3;
          case 263:
            r6 = r5[9];
            r3 = r12.textSecondary;
            if (!(r6 === r3)) { block = 282; continue; }
            r6 = r5[10];
            block = 340; continue;
          case 282:
            r3 = r4[6];
            r7 = r3.label;
            r3 = [];
            r3[0] = r7;
            r7 = {color: null};
            r15 = r12.textSecondary;
            r7.color = r15;
            r3[1] = r7;
            r7 = r12.textSecondary;
            r0 = 9;
            r5[r0] = r7;
            r0 = 10;
            r5[r0] = r3;
            r6 = r3;
          case 340:
            r3 = r5[11];
            if (!(r3 === r14)) { block = 362; continue; }
            r3 = r5[12];
            if (!(r3 === r6)) { block = 362; continue; }
            r7 = r5[13];
            block = 424; continue;
          case 362:
            r3 = r4[5];
            r16 = r3.jsx;
            r3 = r4[2];
            r15 = r3.default;
            r3 = {style: null, children: null};
            r3.style = r6;
            r3.children = r14;
            r3 = Reflect.apply(r16, r1, [r15, r3]);
            r0 = 11;
            r5[r0] = r14;
            r0 = 12;
            r5[r0] = r6;
            r0 = 13;
            r5[r0] = r3;
            r7 = r3;
          case 424:
            r3 = r5[14];
            if (!(r3 === r13)) { block = 505; continue; }
            r6 = r5[15];
            r3 = r12.inputBg;
            if (!(r6 === r3)) { block = 505; continue; }
            r6 = r5[16];
            r3 = r12.placeholder;
            if (!(r6 === r3)) { block = 505; continue; }
            r6 = r5[17];
            r3 = r12.text;
            if (!(r6 === r3)) { block = 505; continue; }
            r3 = r5[18];
            if (!(r3 === r11)) { block = 505; continue; }
            r3 = r5[19];
            if (!(r3 === r10)) { block = 505; continue; }
            r3 = r5[20];
            if (!(r3 === r9)) { block = 505; continue; }
            r6 = r5[21];
            block = 694; continue;
          case 505:
            r3 = r13;
            if (r3) { block = 619; continue; }
            r14 = r4[5];
            r16 = r14.jsx;
            r14 = r4[4];
            r15 = r14.default;
            r14 = {};
            r23 = r14;
            r22 = r11;
            r17 = H.spread(r23, r22);
            r17 = r12.placeholder;
            H.own(r14, "placeholderTextColor", r17);
            r17 = r4[6];
            r18 = r17.input;
            r17 = [];
            r17[0] = r18;
            r18 = {backgroundColor: null, color: null};
            r19 = r12.inputBg;
            r18.backgroundColor = r19;
            r19 = r12.text;
            r18.color = r19;
            r17[1] = r18;
            r17[2] = r10;
            r17[3] = r9;
            H.own(r14, "style", r17);
            r3 = Reflect.apply(r16, r1, [r15, r14]);
          case 619:
            r0 = 14;
            r5[r0] = r13;
            r13 = r12.inputBg;
            r0 = 15;
            r5[r0] = r13;
            r13 = r12.placeholder;
            r0 = 16;
            r5[r0] = r13;
            r12 = r12.text;
            r0 = 17;
            r5[r0] = r12;
            r0 = 18;
            r5[r0] = r11;
            r0 = 19;
            r5[r0] = r10;
            r0 = 20;
            r5[r0] = r9;
            r0 = 21;
            r5[r0] = r3;
            r6 = r3;
          case 694:
            r3 = r5[22];
            if (!(r3 === r8)) { block = 724; continue; }
            r3 = r5[23];
            if (!(r3 === r7)) { block = 724; continue; }
            r3 = r5[24];
            if (!(r3 === r6)) { block = 724; continue; }
            r3 = r5[25];
            block = 805; continue;
          case 724:
            r9 = r4[5];
            r10 = r9.jsxs;
            r4 = r4[3];
            r9 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r8;
            r11 = [];
            r11[0] = r7;
            r11[1] = r6;
            r4.children = r11;
            r4 = Reflect.apply(r10, r1, [r9, r4]);
            r0 = 22;
            r5[r0] = r8;
            r0 = 23;
            r5[r0] = r7;
            r0 = 24;
            r5[r0] = r6;
            r0 = 25;
            r5[r0] = r4;
            r3 = r4;
          case 805:
            return r3;
        }
      }
    }, env);
  }

  return make1835(void 0);
};
