// Metro 2695 · AwaitingStartStrip
module.exports = function(H) {
  // F2696
  function make2696(env) {
    return H.capture(function module2695(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[2] = imported3;
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value8;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      scope[4] = imported6;
      const value10 = {sending: null, delivered: null};
      const value11 = {text: "chat.awaiting.sending", a11y: "chat.bubble.sendingA11y"};
      value10.sending = value11;
      const value12 = {text: "chat.awaiting.delivered", a11y: "chat.bubble.sentA11y"};
      value10.delivered = value12;
      scope[5] = value10;
      const get_default3 = value4.default;
      const get_memo = get_default3.memo;
      const fn_AwaitingStartStrip = make17962(scope);
      const value13 = Reflect.apply(get_memo, get_default3, [fn_AwaitingStartStrip]);
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value14 = {strip: null, row: null, text: null, divider: null};
      const value15 = {flexDirection: "column", alignSelf: "stretch", minWidth: 0};
      value14.strip = value15;
      const value16 = {flexDirection: "row", alignItems: "center", gap: 6, minWidth: 0, paddingHorizontal: 2};
      value14.row = value16;
      const value17 = {fontSize: 12, lineHeight: 22};
      value14.text = value17;
      const value18 = {height: null, marginTop: 8, marginBottom: 10};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value18.height = get_hairlineWidth;
      value14.divider = value18;
      const value19 = Reflect.apply(get_create, get_StyleSheet, [value14]);
      scope[6] = value19;
      exports.default = value13;
      return void 0;
    }, env);
  }

  // F17962 · AwaitingStartStrip
  function make17962(env) {
    return H.capture(function AwaitingStartStrip(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r3 = arg1;
            r5 = r9[0];
            r2 = r9[1];
            r4 = r2[5];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 20;
            r4 = Reflect.apply(r4, r1, [r0]);
            r6 = r3.phase;
            r7 = r3.divider;
            r3 = r2[6];
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.useT;
            r3 = Reflect.apply(r3, r1, []);
            r2 = r2[7];
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r5 = r2.colors;
            r2 = r9[5];
            r10 = r2[r6];
            r6 = r4[0];
            r2 = r5.border;
            if (!(r6 === r2)) { block = 125; continue; }
            r2 = r4[1];
            if (!(r2 === r7)) { block = 125; continue; }
            r6 = r4[2];
            block = 229; continue;
          case 125:
            r2 = null;
            if (!r7) { block = 201; continue; }
            r8 = r9[4];
            r12 = r8.jsx;
            r8 = r9[2];
            r11 = r8.View;
            r8 = {style: null};
            r13 = r9[6];
            r14 = r13.divider;
            r13 = [];
            r13[0] = r14;
            r14 = {backgroundColor: null};
            r15 = r5.border;
            r14.backgroundColor = r15;
            r13[1] = r14;
            r8.style = r13;
            r2 = Reflect.apply(r12, r1, [r11, r8]);
          case 201:
            r8 = r5.border;
            r0 = 0;
            r4[r0] = r8;
            r0 = 1;
            r4[r0] = r7;
            r0 = 2;
            r4[r0] = r2;
            r6 = r2;
          case 229:
            r7 = r4[3];
            r2 = r10.a11y;
            if (!(r7 === r2)) { block = 257; continue; }
            r2 = r4[4];
            if (!(r2 === r3)) { block = 257; continue; }
            r7 = r4[5];
            block = 298; continue;
          case 257:
            r2 = r10.a11y;
            r2 = Reflect.apply(r3, r1, [r2]);
            r8 = r10.a11y;
            r0 = 3;
            r4[r0] = r8;
            r0 = 4;
            r4[r0] = r3;
            r0 = 5;
            r4[r0] = r2;
            r7 = r2;
          case 298:
            r8 = r4[6];
            r2 = r5.textMuted;
            if (!(r8 === r2)) { block = 317; continue; }
            r8 = r4[7];
            block = 375; continue;
          case 317:
            r2 = r9[6];
            r11 = r2.text;
            r2 = [];
            r2[0] = r11;
            r11 = {color: null};
            r12 = r5.textMuted;
            r11.color = r12;
            r2[1] = r11;
            r5 = r5.textMuted;
            r0 = 6;
            r4[r0] = r5;
            r0 = 7;
            r4[r0] = r2;
            r8 = r2;
          case 375:
            r5 = r4[8];
            r2 = r10.text;
            if (!(r5 === r2)) { block = 402; continue; }
            r2 = r4[9];
            if (!(r2 === r3)) { block = 402; continue; }
            r5 = r4[10];
            block = 441; continue;
          case 402:
            r2 = r10.text;
            r2 = Reflect.apply(r3, r1, [r2]);
            r10 = r10.text;
            r0 = 8;
            r4[r0] = r10;
            r0 = 9;
            r4[r0] = r3;
            r0 = 10;
            r4[r0] = r2;
            r5 = r2;
          case 441:
            r2 = r4[11];
            if (!(r2 === r8)) { block = 463; continue; }
            r2 = r4[12];
            if (!(r2 === r5)) { block = 463; continue; }
            r3 = r4[13];
            block = 525; continue;
          case 463:
            r2 = r9[4];
            r11 = r2.jsx;
            r2 = r9[3];
            r10 = r2.default;
            r2 = {style: null, children: null};
            r2.style = r8;
            r2.children = r5;
            r2 = Reflect.apply(r11, r1, [r10, r2]);
            r0 = 11;
            r4[r0] = r8;
            r0 = 12;
            r4[r0] = r5;
            r0 = 13;
            r4[r0] = r2;
            r3 = r2;
          case 525:
            r2 = r4[14];
            if (!(r2 === r7)) { block = 547; continue; }
            r2 = r4[15];
            if (!(r2 === r3)) { block = 547; continue; }
            r5 = r4[16];
            block = 626; continue;
          case 547:
            r2 = r9[4];
            r10 = r2.jsx;
            r2 = r9[2];
            r8 = r2.View;
            r2 = {style: null, accessibilityLabel: null, children: null};
            r11 = r9[6];
            r11 = r11.row;
            r2.style = r11;
            r2.accessibilityLabel = r7;
            r2.children = r3;
            r2 = Reflect.apply(r10, r1, [r8, r2]);
            r0 = 14;
            r4[r0] = r7;
            r0 = 15;
            r4[r0] = r3;
            r0 = 16;
            r4[r0] = r2;
            r5 = r2;
          case 626:
            r2 = r4[17];
            if (!(r2 === r6)) { block = 648; continue; }
            r2 = r4[18];
            if (!(r2 === r5)) { block = 648; continue; }
            r2 = r4[19];
            block = 732; continue;
          case 648:
            r3 = r9[4];
            r8 = r3.jsxs;
            r3 = r9[2];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r9 = r9[6];
            r9 = r9.strip;
            r3.style = r9;
            r9 = [];
            r9[0] = r6;
            r9[1] = r5;
            r3.children = r9;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 17;
            r4[r0] = r6;
            r0 = 18;
            r4[r0] = r5;
            r0 = 19;
            r4[r0] = r3;
            r2 = r3;
          case 732:
            return r2;
        }
      }
    }, env);
  }

  return make2696(void 0);
};
