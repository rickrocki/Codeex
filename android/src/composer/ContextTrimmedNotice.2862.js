// Metro 2862 · ContextTrimmedNotice
module.exports = function(H) {
  // F2863
  function make2863(env) {
    return H.capture(function module2862(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18571(scope);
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

  // F18571 · ContextTrimmedNotice
  function make18571(env) {
    return H.capture(function ContextTrimmedNotice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = r3[0];
            r2 = r3[1];
            r4 = r2[5];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 13;
            r4 = Reflect.apply(r4, r1, [r0]);
            r6 = r2[6];
            r6 = Reflect.apply(r5, r1, [r6]);
            r6 = r6.useTheme;
            r6 = Reflect.apply(r6, r1, []);
            r7 = r6.colors;
            r2 = r2[7];
            r2 = Reflect.apply(r5, r1, [r2]);
            r2 = r2.useT;
            r5 = Reflect.apply(r2, r1, []);
            r6 = r4[0];
            r2 = r7.border;
            if (!(r6 === r2)) { block = 108; continue; }
            r6 = r4[1];
            r2 = r7.surface;
            if (!(r6 === r2)) { block = 108; continue; }
            r6 = r4[2];
            block = 186; continue;
          case 108:
            r2 = r3[5];
            r8 = r2.row;
            r2 = [];
            r2[0] = r8;
            r8 = {backgroundColor: null, borderColor: null};
            r9 = r7.surface;
            r8.backgroundColor = r9;
            r9 = r7.border;
            r8.borderColor = r9;
            r2[1] = r8;
            r8 = r7.border;
            r0 = 0;
            r4[r0] = r8;
            r8 = r7.surface;
            r0 = 1;
            r4[r0] = r8;
            r0 = 2;
            r4[r0] = r2;
            r6 = r2;
          case 186:
            r8 = r4[3];
            r2 = r7.textMuted;
            if (!(r8 === r2)) { block = 205; continue; }
            r8 = r4[4];
            block = 263; continue;
          case 205:
            r2 = r3[5];
            r9 = r2.text;
            r2 = [];
            r2[0] = r9;
            r9 = {color: null};
            r10 = r7.textMuted;
            r9.color = r10;
            r2[1] = r9;
            r7 = r7.textMuted;
            r0 = 3;
            r4[r0] = r7;
            r0 = 4;
            r4[r0] = r2;
            r8 = r2;
          case 263:
            r2 = r4[5];
            if (!(r2 === r5)) { block = 277; continue; }
            r7 = r4[6];
            block = 303; continue;
          case 277:
            r2 = "localAgentChat.composer.contextTrimmed";
            r2 = Reflect.apply(r5, r1, [r2]);
            r0 = 5;
            r4[r0] = r5;
            r0 = 6;
            r4[r0] = r2;
            r7 = r2;
          case 303:
            r2 = r4[7];
            if (!(r2 === r8)) { block = 325; continue; }
            r2 = r4[8];
            if (!(r2 === r7)) { block = 325; continue; }
            r5 = r4[9];
            block = 391; continue;
          case 325:
            r2 = r3[4];
            r10 = r2.jsx;
            r2 = r3[3];
            r9 = r2.default;
            r2 = {style: null, numberOfLines: 3, children: null};
            r2.style = r8;
            r2.children = r7;
            r2 = Reflect.apply(r10, r1, [r9, r2]);
            r0 = 7;
            r4[r0] = r8;
            r0 = 8;
            r4[r0] = r7;
            r0 = 9;
            r4[r0] = r2;
            r5 = r2;
          case 391:
            r2 = r4[10];
            if (!(r2 === r6)) { block = 413; continue; }
            r2 = r4[11];
            if (!(r2 === r5)) { block = 413; continue; }
            r2 = r4[12];
            block = 475; continue;
          case 413:
            r7 = r3[4];
            r8 = r7.jsx;
            r3 = r3[2];
            r7 = r3.View;
            r3 = {style: null, children: null};
            r3.style = r6;
            r3.children = r5;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 10;
            r4[r0] = r6;
            r0 = 11;
            r4[r0] = r5;
            r0 = 12;
            r4[r0] = r3;
            r2 = r3;
          case 475:
            return r2;
        }
      }
    }, env);
  }

  return make2863(void 0);
};
