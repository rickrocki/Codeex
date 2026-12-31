// Metro 2861 · OfflineReadOnlyNotice
module.exports = function(H) {
  // F2862
  function make2862(env) {
    return H.capture(function module2861(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18570(scope);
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
      const value8 = dependencies[4];
      const imported6 = metroRequire(value8);
      scope[4] = imported6;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value9 = {row: null, text: null};
      const value10 = {borderWidth: 1, borderRadius: 10, borderCurve: "continuous", paddingHorizontal: 12, paddingVertical: 8};
      value9.row = value10;
      const value11 = {fontSize: 12, lineHeight: 18};
      value9.text = value11;
      const value12 = Reflect.apply(get_create, get_StyleSheet, [value9]);
      scope[5] = value12;
      return void 0;
    }, env);
  }

  // F18570 · OfflineReadOnlyNotice
  function make18570(env) {
    return H.capture(function OfflineReadOnlyNotice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r6 = r4[0];
            r3 = r4[1];
            r5 = r3[5];
            r1 = void 0;
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.c;
            r0 = 14;
            r5 = Reflect.apply(r5, r1, [r0]);
            r7 = arg1;
            r10 = r7.hasContent;
            r7 = r3[6];
            r7 = Reflect.apply(r6, r1, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r1, []);
            r8 = r7.colors;
            r3 = r3[7];
            r3 = Reflect.apply(r6, r1, [r3]);
            r3 = r3.useT;
            r6 = Reflect.apply(r3, r1, []);
            r7 = r5[0];
            r3 = r8.border;
            if (!(r7 === r3)) { block = 117; continue; }
            r7 = r5[1];
            r3 = r8.surface;
            if (!(r7 === r3)) { block = 117; continue; }
            r7 = r5[2];
            block = 195; continue;
          case 117:
            r3 = r4[5];
            r9 = r3.row;
            r3 = [];
            r3[0] = r9;
            r9 = {backgroundColor: null, borderColor: null};
            r11 = r8.surface;
            r9.backgroundColor = r11;
            r11 = r8.border;
            r9.borderColor = r11;
            r3[1] = r9;
            r9 = r8.border;
            r0 = 0;
            r5[r0] = r9;
            r9 = r8.surface;
            r0 = 1;
            r5[r0] = r9;
            r0 = 2;
            r5[r0] = r3;
            r7 = r3;
          case 195:
            r9 = r5[3];
            r3 = r8.textMuted;
            if (!(r9 === r3)) { block = 214; continue; }
            r9 = r5[4];
            block = 272; continue;
          case 214:
            r3 = r4[5];
            r11 = r3.text;
            r3 = [];
            r3[0] = r11;
            r11 = {color: null};
            r12 = r8.textMuted;
            r11.color = r12;
            r3[1] = r11;
            r8 = r8.textMuted;
            r0 = 3;
            r5[r0] = r8;
            r0 = 4;
            r5[r0] = r3;
            r9 = r3;
          case 272:
            r3 = r5[5];
            if (!(r3 === r10)) { block = 294; continue; }
            r3 = r5[6];
            if (!(r3 === r6)) { block = 294; continue; }
            r8 = r5[7];
            block = 344; continue;
          case 294:
            r2 = false;
            if (r10 === r2) { block = 311; continue; }
            r3 = "chat.composer.offlineReadOnly";
            r3 = Reflect.apply(r6, r1, [r3]);
            block = 320; continue;
          case 311:
            r11 = "chat.composer.offlineNoCache";
            r3 = Reflect.apply(r6, r1, [r11]);
          case 320:
            r0 = 5;
            r5[r0] = r10;
            r0 = 6;
            r5[r0] = r6;
            r0 = 7;
            r5[r0] = r3;
            r8 = r3;
          case 344:
            if (arg1.recoveringLink) r8 = '正在恢复连接…';
            r3 = r5[8];
            if (!(r3 === r9)) { block = 366; continue; }
            r3 = r5[9];
            if (!(r3 === r8)) { block = 366; continue; }
            r6 = r5[10];
            block = 432; continue;
          case 366:
            r3 = r4[4];
            r11 = r3.jsx;
            r3 = r4[3];
            r10 = r3.default;
            r3 = {style: null, numberOfLines: 3, children: null};
            r3.style = r9;
            r3.children = r8;
            r3 = Reflect.apply(r11, r1, [r10, r3]);
            r0 = 8;
            r5[r0] = r9;
            r0 = 9;
            r5[r0] = r8;
            r0 = 10;
            r5[r0] = r3;
            r6 = r3;
          case 432:
            r3 = r5[11];
            if (!(r3 === r7)) { block = 454; continue; }
            r3 = r5[12];
            if (!(r3 === r6)) { block = 454; continue; }
            r3 = r5[13];
            block = 516; continue;
          case 454:
            r8 = r4[4];
            r9 = r8.jsx;
            r4 = r4[2];
            r8 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r7;
            r4.children = r6;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 11;
            r5[r0] = r7;
            r0 = 12;
            r5[r0] = r6;
            r0 = 13;
            r5[r0] = r4;
            r3 = r4;
          case 516:
            return r3;
        }
      }
    }, env);
  }

  return make2862(void 0);
};
