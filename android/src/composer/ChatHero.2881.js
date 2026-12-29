// Metro 2881 · ChatHero
module.exports = function(H) {
  // F2882
  function make2882(env) {
    return H.capture(function module2881(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ChatHero = make18628(scope);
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
      const value12 = {root: null, headlineRow: null, brandBlock: null, brandRow: null, tagCorner: null, headlineText: null};
      const value13 = {flex: 1, alignItems: "center", justifyContent: "center", minWidth: 0, overflow: "hidden", gap: 20};
      value12.root = value13;
      const value14 = {flexDirection: "row", alignItems: "center", justifyContent: "center", alignSelf: "stretch", paddingHorizontal: 24};
      value12.headlineRow = value14;
      const value15 = {position: "relative", maxWidth: "100%"};
      value12.brandBlock = value15;
      const value16 = {flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 10, flexShrink: 1, minWidth: 0};
      value12.brandRow = value16;
      const value17 = {position: "absolute", top: -8, right: -10};
      value12.tagCorner = value17;
      const value18 = {fontSize: 30, fontWeight: "500", lineHeight: 38, flexShrink: 1, minWidth: 0};
      value12.headlineText = value18;
      const value19 = Reflect.apply(get_create, get_StyleSheet, [value12]);
      scope[6] = value19;
      return void 0;
    }, env);
  }

  // F18628 · ChatHero
  function make18628(env) {
    return H.capture(function ChatHero(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r7 = arg1;
            r11 = r4[0];
            r3 = r4[1];
            r5 = r3[6];
            r1 = void 0;
            r5 = Reflect.apply(r11, r1, [r5]);
            r5 = r5.c;
            r0 = 19;
            r5 = Reflect.apply(r5, r1, [r0]);
            r6 = r7.headline;
            r8 = r7.children;
            r13 = r7.style;
            r7 = r3[7];
            r7 = Reflect.apply(r11, r1, [r7]);
            r7 = r7.useTheme;
            r7 = Reflect.apply(r7, r1, []);
            r10 = r7.colors;
            r7 = r3[8];
            r7 = Reflect.apply(r11, r1, [r7]);
            r7 = r7.useT;
            r9 = Reflect.apply(r7, r1, []);
            r7 = r3[9];
            r7 = Reflect.apply(r11, r1, [r7]);
            r7 = r7.useBrand;
            r7 = Reflect.apply(r7, r1, []);
            r2 = null;
            if (!(r6 == r2)) { block = 146; continue; }
            r7 = r7.name;
            if (r7) { block = 143; continue; }
            r12 = r3[10];
            r12 = Reflect.apply(r11, r1, [r12]);
            r7 = r12.DEFAULT_BRAND_NAME;
          case 143:
            r6 = r7;
          case 146:
            r7 = r5[0];
            if (!(r7 === r13)) { block = 160; continue; }
            r7 = r5[1];
            block = 198; continue;
          case 160:
            r12 = r4[6];
            r14 = r12.root;
            r12 = [];
            r12[0] = r14;
            r12[1] = r13;
            r0 = 0;
            r5[r0] = r13;
            r0 = 1;
            r5[r0] = r12;
            r7 = r12;
          case 198:
            r13 = r5[2];
            r12 = globalThis;
            r15 = H.globalValue("Symbol");
            r14 = r15.for;
            r12 = "react.memo_cache_sentinel";
            r12 = Reflect.apply(r14, r15, [r12]);
            if (r13 === r12) { block = 234; continue; }
            r16 = r5[2];
            block = 284; continue;
          case 234:
            r12 = r4[5];
            r12 = r12.jsx;
            r3 = r3[11];
            r3 = Reflect.apply(r11, r1, [r3]);
            r11 = r3.BrandLogo;
            r3 = {size: 44};
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r0 = 2;
            r5[r0] = r3;
            r16 = r3;
          case 284:
            r11 = r5[3];
            r3 = r10.text;
            if (!(r11 === r3)) { block = 303; continue; }
            r11 = r5[4];
            block = 362; continue;
          case 303:
            r3 = r4[6];
            r12 = r3.headlineText;
            r3 = [];
            r3[0] = r12;
            r12 = {color: null};
            r13 = r10.text;
            r12.color = r13;
            r3[1] = r12;
            r10 = r10.text;
            r0 = 3;
            r5[r0] = r10;
            r0 = 4;
            r5[r0] = r3;
            r11 = r3;
          case 362:
            r3 = r5[5];
            if (!(r3 === r11)) { block = 384; continue; }
            r3 = r5[6];
            if (!(r3 === r6)) { block = 384; continue; }
            r10 = r5[7];
            block = 506; continue;
          case 384:
            r15 = r4[5];
            r13 = r15.jsxs;
            r3 = r4[2];
            r12 = r3.View;
            r3 = {style: null, children: null};
            r14 = r4[6];
            r14 = r14.brandRow;
            r3.style = r14;
            r14 = [];
            r14[0] = r16;
            r17 = r15.jsx;
            r15 = r4[3];
            r16 = r15.default;
            r15 = {style: null, numberOfLines: 1, children: null};
            r15.style = r11;
            r15.children = r6;
            r15 = Reflect.apply(r17, r1, [r16, r15]);
            r14[1] = r15;
            r3.children = r14;
            r3 = Reflect.apply(r13, r1, [r12, r3]);
            r0 = 5;
            r5[r0] = r11;
            r0 = 6;
            r5[r0] = r6;
            r0 = 7;
            r5[r0] = r3;
            r10 = r3;
          case 506:
            r3 = r5[8];
            if (!(r3 === r9)) { block = 520; continue; }
            r6 = r5[9];
            block = 546; continue;
          case 520:
            r3 = "chat.hero.preview";
            r3 = Reflect.apply(r9, r1, [r3]);
            r0 = 8;
            r5[r0] = r9;
            r0 = 9;
            r5[r0] = r3;
            r6 = r3;
          case 546:
            r3 = r5[10];
            if (!(r3 === r6)) { block = 560; continue; }
            r9 = r5[11];
            block = 659; continue;
          case 560:
            r13 = r4[5];
            r12 = r13.jsx;
            r3 = r4[2];
            r11 = r3.View;
            r3 = {style: null, children: null};
            r14 = r4[6];
            r14 = r14.tagCorner;
            r3.style = r14;
            r15 = r13.jsx;
            r13 = r4[4];
            r14 = r13.default;
            r13 = {size: "small", label: null};
            r13.label = r6;
            r13 = Reflect.apply(r15, r1, [r14, r13]);
            r3.children = r13;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r0 = 10;
            r5[r0] = r6;
            r0 = 11;
            r5[r0] = r3;
            r9 = r3;
          case 659:
            r3 = r5[12];
            if (!(r3 === r10)) { block = 681; continue; }
            r3 = r5[13];
            if (!(r3 === r9)) { block = 681; continue; }
            r6 = r5[14];
            block = 801; continue;
          case 681:
            r14 = r4[5];
            r12 = r14.jsx;
            r13 = r4[2];
            r11 = r13.View;
            r3 = {style: null, children: null};
            r16 = r4[6];
            r15 = r16.headlineRow;
            r3.style = r15;
            r15 = r14.jsxs;
            r14 = r13.View;
            r13 = {style: null, children: null};
            r16 = r16.brandBlock;
            r13.style = r16;
            r16 = [];
            r16[0] = r10;
            r16[1] = r9;
            r13.children = r16;
            r13 = Reflect.apply(r15, r1, [r14, r13]);
            r3.children = r13;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r0 = 12;
            r5[r0] = r10;
            r0 = 13;
            r5[r0] = r9;
            r0 = 14;
            r5[r0] = r3;
            r6 = r3;
          case 801:
            r3 = r5[15];
            if (!(r3 === r8)) { block = 831; continue; }
            r3 = r5[16];
            if (!(r3 === r7)) { block = 831; continue; }
            r3 = r5[17];
            if (!(r3 === r6)) { block = 831; continue; }
            r3 = r5[18];
            block = 912; continue;
          case 831:
            r9 = r4[5];
            r10 = r9.jsxs;
            r4 = r4[2];
            r9 = r4.View;
            r4 = {style: null, children: null};
            r4.style = r7;
            r11 = [];
            r11[0] = r6;
            r11[1] = r8;
            r4.children = r11;
            r4 = Reflect.apply(r10, r1, [r9, r4]);
            r0 = 15;
            r5[r0] = r8;
            r0 = 16;
            r5[r0] = r7;
            r0 = 17;
            r5[r0] = r6;
            r0 = 18;
            r5[r0] = r4;
            r3 = r4;
          case 912:
            return r3;
        }
      }
    }, env);
  }

  return make2882(void 0);
};
