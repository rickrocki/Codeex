// Metro 1941 · AnswerTextPreview
module.exports = function(H) {
  // F1942
  function make1942(env) {
    return H.capture(function module1941(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make13661(scope);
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
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value12 = {wrap: null, caption: null, stage: null};
      const value13 = {width: "100%", marginTop: 14};
      value12.wrap = value13;
      const value14 = {fontSize: 11, fontWeight: "700", letterSpacing: 0.6, marginBottom: 8};
      value12.caption = value14;
      const value15 = {width: "100%", borderRadius: 12, borderCurve: "continuous", padding: 12};
      value12.stage = value15;
      const value16 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      scope[6] = value16;
      return void 0;
    }, env);
  }

  // F13661 · AnswerTextPreview
  function make13661(env) {
    return H.capture(function AnswerTextPreview(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r13 = r9[0];
            r12 = r9[1];
            r2 = r12[6];
            r1 = void 0;
            r2 = Reflect.apply(r13, r1, [r2]);
            r2 = r2.c;
            r0 = 26;
            r4 = Reflect.apply(r2, r1, [r0]);
            r2 = arg1;
            r8 = r2.scope;
            r2 = r12[7];
            r2 = Reflect.apply(r13, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r3 = r2.colors;
            r2 = r12[8];
            r2 = Reflect.apply(r13, r1, [r2]);
            r2 = r2.useT;
            r6 = Reflect.apply(r2, r1, []);
            r5 = r4[0];
            r2 = r3.textMuted;
            if (!(r5 === r2)) { block = 104; continue; }
            r11 = r4[1];
            block = 162; continue;
          case 104:
            r2 = r9[6];
            r5 = r2.caption;
            r2 = [];
            r2[0] = r5;
            r5 = {color: null};
            r7 = r3.textMuted;
            r5.color = r7;
            r2[1] = r5;
            r5 = r3.textMuted;
            r0 = 0;
            r4[r0] = r5;
            r0 = 1;
            r4[r0] = r2;
            r11 = r2;
          case 162:
            r2 = r4[2];
            if (!(r2 === r6)) { block = 176; continue; }
            r10 = r4[3];
            block = 202; continue;
          case 176:
            r2 = "settings.brand.answer.preview";
            r2 = Reflect.apply(r6, r1, [r2]);
            r0 = 2;
            r4[r0] = r6;
            r0 = 3;
            r4[r0] = r2;
            r10 = r2;
          case 202:
            r2 = r12[9];
            r2 = Reflect.apply(r13, r1, [r2]);
            r2 = r2.ANSWER_SCOPE_LABELS;
            r5 = r2[r8];
            r2 = r4[4];
            if (!(r2 === r6)) { block = 243; continue; }
            r2 = r4[5];
            if (!(r2 === r5)) { block = 243; continue; }
            r7 = r4[6];
            block = 272; continue;
          case 243:
            r2 = Reflect.apply(r6, r1, [r5]);
            r0 = 4;
            r4[r0] = r6;
            r0 = 5;
            r4[r0] = r5;
            r0 = 6;
            r4[r0] = r2;
            r7 = r2;
          case 272:
            r2 = r4[7];
            if (!(r2 === r11)) { block = 302; continue; }
            r2 = r4[8];
            if (!(r2 === r10)) { block = 302; continue; }
            r2 = r4[9];
            if (!(r2 === r7)) { block = 302; continue; }
            r5 = r4[10];
            block = 391; continue;
          case 302:
            r2 = r9[5];
            r15 = r2.jsxs;
            r2 = r9[4];
            r14 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r11;
            r16 = [];
            r16[0] = r10;
            r17 = " · ";
            r16[1] = r17;
            r16[2] = r7;
            r2.children = r16;
            r2 = Reflect.apply(r15, r1, [r14, r2]);
            r0 = 7;
            r4[r0] = r11;
            r0 = 8;
            r4[r0] = r10;
            r0 = 9;
            r4[r0] = r7;
            r0 = 10;
            r4[r0] = r2;
            r5 = r2;
          case 391:
            r7 = r4[11];
            r2 = r3.sunkenBg;
            if (!(r7 === r2)) { block = 411; continue; }
            r7 = r4[12];
            block = 472; continue;
          case 411:
            r2 = r9[6];
            r10 = r2.stage;
            r2 = [];
            r2[0] = r10;
            r10 = {backgroundColor: null};
            r11 = r3.sunkenBg;
            r10.backgroundColor = r11;
            r2[1] = r10;
            r3 = r3.sunkenBg;
            r0 = 11;
            r4[r0] = r3;
            r0 = 12;
            r4[r0] = r2;
            r7 = r2;
          case 472:
            r2 = r4[13];
            if (!(r2 === r6)) { block = 486; continue; }
            r3 = r4[14];
            block = 512; continue;
          case 486:
            r2 = "settings.brand.answer.sample";
            r2 = Reflect.apply(r6, r1, [r2]);
            r0 = 13;
            r4[r0] = r6;
            r0 = 14;
            r4[r0] = r2;
            r3 = r2;
          case 512:
            r2 = r4[15];
            if (!(r2 === r3)) { block = 526; continue; }
            r6 = r4[16];
            block = 581; continue;
          case 526:
            r2 = r9[5];
            r11 = r2.jsx;
            r2 = r9[3];
            r10 = r2.default;
            r2 = {size: 16, children: null};
            r2.children = r3;
            r2 = Reflect.apply(r11, r1, [r10, r2]);
            r0 = 15;
            r4[r0] = r3;
            r0 = 16;
            r4[r0] = r2;
            r6 = r2;
          case 581:
            r2 = r4[17];
            if (!(r2 === r8)) { block = 603; continue; }
            r2 = r4[18];
            if (!(r2 === r6)) { block = 603; continue; }
            r3 = r4[19];
            block = 711; continue;
          case 603:
            r14 = r9[5];
            r11 = r14.jsx;
            r2 = r12[10];
            r2 = Reflect.apply(r13, r1, [r2]);
            r10 = r2.ZoneFontScale;
            r2 = {zone: "center", children: null};
            r14 = r14.jsx;
            r12 = r12[11];
            r12 = Reflect.apply(r13, r1, [r12]);
            r13 = r12.AnswerTextPreviewScope;
            r12 = {scope: null, children: null};
            r12.scope = r8;
            r12.children = r6;
            r12 = Reflect.apply(r14, r1, [r13, r12]);
            r2.children = r12;
            r2 = Reflect.apply(r11, r1, [r10, r2]);
            r0 = 17;
            r4[r0] = r8;
            r0 = 18;
            r4[r0] = r6;
            r0 = 19;
            r4[r0] = r2;
            r3 = r2;
          case 711:
            r2 = r4[20];
            if (!(r2 === r7)) { block = 733; continue; }
            r2 = r4[21];
            if (!(r2 === r3)) { block = 733; continue; }
            r6 = r4[22];
            block = 795; continue;
          case 733:
            r2 = r9[5];
            r10 = r2.jsx;
            r2 = r9[2];
            r8 = r2.View;
            r2 = {style: null, children: null};
            r2.style = r7;
            r2.children = r3;
            r2 = Reflect.apply(r10, r1, [r8, r2]);
            r0 = 20;
            r4[r0] = r7;
            r0 = 21;
            r4[r0] = r3;
            r0 = 22;
            r4[r0] = r2;
            r6 = r2;
          case 795:
            r2 = r4[23];
            if (!(r2 === r6)) { block = 817; continue; }
            r2 = r4[24];
            if (!(r2 === r5)) { block = 817; continue; }
            r2 = r4[25];
            block = 901; continue;
          case 817:
            r3 = r9[5];
            r8 = r3.jsxs;
            r3 = r9[2];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r9 = r9[6];
            r9 = r9.wrap;
            r3.style = r9;
            r9 = [];
            r9[0] = r5;
            r9[1] = r6;
            r3.children = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 23;
            r4[r0] = r6;
            r0 = 24;
            r4[r0] = r5;
            r0 = 25;
            r4[r0] = r3;
            r2 = r3;
          case 901:
            return r2;
        }
      }
    }, env);
  }

  return make1942(void 0);
};
