// Metro 1942 · MarkdownBodyMemo
module.exports = function(H) {
  // F1943
  function make1943(env) {
    return H.capture(function module1942(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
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
      const get_default2 = value4.default;
      const get_memo = get_default2.memo;
      const fn_MarkdownBodyMemo = make13662(scope);
      const value6 = Reflect.apply(get_memo, get_default2, [fn_MarkdownBodyMemo]);
      exports.default = value6;
      return void 0;
    }, env);
  }

  // F13662 · MarkdownBodyMemo
  function make13662(env) {
    return H.capture(function MarkdownBodyMemo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r5 = arg1;
            r10 = r11[0];
            r3 = r11[1];
            r2 = r3[3];
            r1 = void 0;
            r2 = Reflect.apply(r10, r1, [r2]);
            r2 = r2.c;
            r0 = 9;
            r4 = Reflect.apply(r2, r1, [r0]);
            r8 = r5.children;
            r2 = r5.size;
            r7 = r5.highlight;
            r5 = r5.streaming;
            r6 = 16;
            if (r2 === r1) { block = 70; continue; }
            r6 = r2;
          case 70:
            r2 = r3[4];
            r2 = Reflect.apply(r10, r1, [r2]);
            r2 = r2.useTheme;
            r2 = Reflect.apply(r2, r1, []);
            r13 = r2.mode;
            r12 = r2.colors;
            r2 = r4[0];
            if (!(r2 === r13)) { block = 120; continue; }
            r2 = r4[1];
            if (!(r2 === r12)) { block = 120; continue; }
            r9 = r4[2];
            block = 188; continue;
          case 120:
            r2 = "light";
            if (r13 === r2) { block = 145; continue; }
            r2 = r3[5];
            r2 = Reflect.apply(r10, r1, [r2]);
            r2 = r2.DEFAULT_THEME;
            block = 165; continue;
          case 145:
            r14 = r3[5];
            r14 = Reflect.apply(r10, r1, [r14]);
            r14 = r14.lightMarkdownTheme;
            r2 = Reflect.apply(r14, r1, [r12]);
          case 165:
            r0 = 0;
            r4[r0] = r13;
            r0 = 1;
            r4[r0] = r12;
            r0 = 2;
            r4[r0] = r2;
            r9 = r2;
          case 188:
            r2 = r4[3];
            if (!(r2 === r9)) { block = 234; continue; }
            r2 = r4[4];
            if (!(r2 === r8)) { block = 234; continue; }
            r2 = r4[5];
            if (!(r2 === r7)) { block = 234; continue; }
            r2 = r4[6];
            if (!(r2 === r6)) { block = 234; continue; }
            r2 = r4[7];
            if (!(r2 === r5)) { block = 234; continue; }
            r2 = r4[8];
            block = 339; continue;
          case 234:
            r11 = r11[2];
            r11 = r11.jsx;
            r3 = r3[6];
            r3 = Reflect.apply(r10, r1, [r3]);
            r10 = r3.MarkdownBody;
            r3 = {children: null, theme: null, baseFontSize: null, highlight: null, streaming: null};
            r3.children = r8;
            r3.theme = r9;
            r3.baseFontSize = r6;
            r3.highlight = r7;
            r3.streaming = r5;
            r3 = Reflect.apply(r11, r1, [r10, r3]);
            r0 = 3;
            r4[r0] = r9;
            r0 = 4;
            r4[r0] = r8;
            r0 = 5;
            r4[r0] = r7;
            r0 = 6;
            r4[r0] = r6;
            r0 = 7;
            r4[r0] = r5;
            r0 = 8;
            r4[r0] = r3;
            r2 = r3;
          case 339:
            return r2;
        }
      }
    }, env);
  }

  return make1943(void 0);
};
