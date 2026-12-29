// Metro 2281 · HighlightedText
module.exports = function(H) {
  // F2282
  function make2282(env) {
    return H.capture(function module2281(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_HighlightedText = make16048(scope);
      scope[6] = fn_HighlightedText;
      scope[7] = make16049(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.HighlightedText = fn_HighlightedText;
      exports.SuggestionList = make16051(scope);
      exports.suggestionRowTint = make16050(void 0);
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
      return void 0;
    }, env);
  }

  // F16048 · HighlightedText
  function make16048(env) {
    return H.capture(function HighlightedText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r13 = H.scope(env);
            r5 = arg1;
            r11 = r3[0];
            r2 = r3[1];
            r4 = r2[6];
            r1 = void 0;
            r4 = Reflect.apply(r11, r1, [r4]);
            r4 = r4.c;
            r0 = 15;
            r4 = Reflect.apply(r4, r1, [r0]);
            r8 = r5.text;
            r9 = r5.query;
            r6 = r5.color;
            r10 = r5.hitColor;
            r13[0] = r10;
            r7 = r5.numberOfLines;
            r14 = r5.style;
            r5 = r4[0];
            if (!(r5 === r6)) { block = 91; continue; }
            r12 = r4[1];
            block = 117; continue;
          case 91:
            r5 = {color: null};
            r5.color = r6;
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r12 = r5;
          case 117:
            r5 = r4[2];
            if (!(r5 === r14)) { block = 139; continue; }
            r5 = r4[3];
            if (!(r5 === r12)) { block = 139; continue; }
            r6 = r4[4];
            block = 175; continue;
          case 139:
            r5 = [];
            r5[0] = r14;
            r5[1] = r12;
            r0 = 2;
            r4[r0] = r14;
            r0 = 3;
            r4[r0] = r12;
            r0 = 4;
            r4[r0] = r5;
            r6 = r5;
          case 175:
            r5 = r4[5];
            if (!(r5 === r10)) { block = 205; continue; }
            r5 = r4[6];
            if (!(r5 === r9)) { block = 205; continue; }
            r5 = r4[7];
            if (!(r5 === r8)) { block = 205; continue; }
            r5 = r4[8];
            block = 303; continue;
          case 205:
            r12 = r4[9];
            if (!(r12 === r10)) { block = 219; continue; }
            r12 = r4[10];
            block = 241; continue;
          case 219:
            r13 = make26492(r13);
            r0 = 9;
            r4[r0] = r10;
            r0 = 10;
            r4[r0] = r13;
            r12 = r13;
          case 241:
            r2 = r2[7];
            r2 = Reflect.apply(r11, r1, [r2]);
            r2 = r2.splitSuggestionMatch;
            r11 = Reflect.apply(r2, r1, [r8, r9]);
            r2 = r11.map;
            r2 = Reflect.apply(r2, r11, [r12]);
            r0 = 5;
            r4[r0] = r10;
            r0 = 6;
            r4[r0] = r9;
            r0 = 7;
            r4[r0] = r8;
            r0 = 8;
            r4[r0] = r2;
            r5 = r2;
          case 303:
            r2 = r4[11];
            if (!(r2 === r7)) { block = 333; continue; }
            r2 = r4[12];
            if (!(r2 === r6)) { block = 333; continue; }
            r2 = r4[13];
            if (!(r2 === r5)) { block = 333; continue; }
            r2 = r4[14];
            block = 410; continue;
          case 333:
            r8 = r3[5];
            r9 = r8.jsx;
            r3 = r3[3];
            r8 = r3.default;
            r3 = {numberOfLines: null, style: null, children: null};
            r3.numberOfLines = r7;
            r3.style = r6;
            r3.children = r5;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 11;
            r4[r0] = r7;
            r0 = 12;
            r4[r0] = r6;
            r0 = 13;
            r4[r0] = r5;
            r0 = 14;
            r4[r0] = r3;
            r2 = r3;
          case 410:
            return r2;
        }
      }
    }, env);
  }

  // F16049 · SuggestionIcon
  function make16049(env) {
    return H.capture(function SuggestionIcon(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r7 = env;
      r2 = arg1;
      r6 = r7[0];
      r3 = r7[1];
      r4 = r3[6];
      r1 = void 0;
      r4 = Reflect.apply(r6, r1, [r4]);
      r4 = r4.c;
      r0 = 6;
      r4 = Reflect.apply(r4, r1, [r0]);
      r8 = r2.kind;
      r5 = r2.color;
      r2 = "history";
      if (!(r8 === r2)) {
        r2 = "search";
        if (!(r8 === r2)) {
          r2 = r4[4];
          if (!(!(r2 === r5))) {
            r2 = r4[5];
          } else {
            r8 = r7[5];
            r10 = r8.jsx;
            r8 = r3[8];
            r8 = Reflect.apply(r6, r1, [r8]);
            r9 = r8.IconGlobeOutline18;
            r8 = {size: 16, color: null};
            r8.color = r5;
            r8 = Reflect.apply(r10, r1, [r9, r8]);
            r0 = 4;
            r4[r0] = r5;
            r0 = 5;
            r4[r0] = r8;
            r2 = r8;
          }
          return r2;
        }
        r2 = r4[2];
        if (!(!(r2 === r5))) {
          r2 = r4[3];
        } else {
          r8 = r7[5];
          r10 = r8.jsx;
          r8 = r3[8];
          r8 = Reflect.apply(r6, r1, [r8]);
          r9 = r8.IconSearchOutline14;
          r8 = {size: 16, color: null};
          r8.color = r5;
          r8 = Reflect.apply(r10, r1, [r9, r8]);
          r0 = 2;
          r4[r0] = r5;
          r0 = 3;
          r4[r0] = r8;
          r2 = r8;
        }
        return r2;
      }
      r2 = r4[0];
      if (!(!(r2 === r5))) {
        r2 = r4[1];
      } else {
        r7 = r7[5];
        r7 = r7.jsx;
        r3 = r3[8];
        r3 = Reflect.apply(r6, r1, [r3]);
        r6 = r3.IconClockOutline16;
        r3 = {size: 16, color: null};
        r3.color = r5;
        r3 = Reflect.apply(r7, r1, [r6, r3]);
        r0 = 0;
        r4[r0] = r5;
        r0 = 1;
        r4[r0] = r3;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F16050 · suggestionRowTint
  function make16050(env) {
    return H.capture(function suggestionRowTint(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r0 = 2;
      r2 = arg1;
      r1 = r2 % r0;
      r0 = 1;
      r2 = void 0;
      if (!(!(r1 === r0))) {
        r4 = arg2;
        r3 = {backgroundColor: null};
        r4 = r4.surface;
        r3.backgroundColor = r4;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F16051 · SuggestionList
  function make16051(env) {
    return H.capture(function SuggestionList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r4 = H.scope(env);
            r8 = arg1;
            r20 = r5[0];
            r19 = r5[1];
            r6 = r19[6];
            r2 = void 0;
            r6 = Reflect.apply(r20, r2, [r6]);
            r6 = r6.c;
            r1 = 25;
            r6 = Reflect.apply(r6, r2, [r1]);
            r13 = r8.items;
            r10 = r8.query;
            r4[0] = r10;
            r11 = r8.onOpen;
            r4[1] = r11;
            r12 = r8.onFill;
            r4[2] = r12;
            r15 = r8.colors;
            r4[3] = r15;
            r16 = r8.containerStyle;
            r7 = r8.rowStyle;
            r17 = r8.fillLabel;
            if (!(r7 === r2)) { block = 127; continue; }
            r8 = r19[9];
            r8 = Reflect.apply(r20, r2, [r8]);
            r8 = r8.styles;
            r7 = r8.homeRow;
          case 127:
            r4[4] = r7;
            r8 = r19[10];
            r8 = Reflect.apply(r20, r2, [r8]);
            r8 = r8.useT;
            r9 = Reflect.apply(r8, r2, []);
            r8 = r13.length;
            r1 = 0;
            if (r8 === r1) { block = 668; continue; }
            r8 = r6[1];
            if (!(r8 === r17)) { block = 185; continue; }
            r8 = r6[2];
            if (!(r8 === r9)) { block = 185; continue; }
            r14 = r6[3];
            block = 227; continue;
          case 185:
            r3 = null;
            r8 = r17;
            if (!(r8 == r3)) { block = 203; continue; }
            r18 = "browser.suggestion.fill";
            r8 = Reflect.apply(r9, r2, [r18]);
          case 203:
            r0 = 1;
            r6[r0] = r17;
            r0 = 2;
            r6[r0] = r9;
            r0 = 3;
            r6[r0] = r8;
            r14 = r8;
          case 227:
            r4[5] = r14;
            r8 = r6[4];
            if (!(r8 === r15)) { block = 253; continue; }
            r8 = r6[5];
            if (!(r8 === r16)) { block = 253; continue; }
            r9 = r6[6];
            block = 337; continue;
          case 253:
            r8 = void 0;
            if (!r16) { block = 313; continue; }
            r17 = [];
            r17[0] = r16;
            r18 = {backgroundColor: null, shadowColor: null};
            r21 = r15.cardBg;
            r18.backgroundColor = r21;
            r19 = r19[11];
            r19 = Reflect.apply(r20, r2, [r19]);
            r19 = r19.ink;
            r19 = r19.shadow;
            r18.shadowColor = r19;
            r17[1] = r18;
            r8 = r17;
          case 313:
            r0 = 4;
            r6[r0] = r15;
            r0 = 5;
            r6[r0] = r16;
            r0 = 6;
            r6[r0] = r8;
            r9 = r8;
          case 337:
            r8 = r6[7];
            if (!(r8 === r15)) { block = 402; continue; }
            r8 = r6[8];
            if (!(r8 === r14)) { block = 402; continue; }
            r8 = r6[9];
            if (!(r8 === r13)) { block = 402; continue; }
            r8 = r6[10];
            if (!(r8 === r12)) { block = 402; continue; }
            r8 = r6[11];
            if (!(r8 === r11)) { block = 402; continue; }
            r8 = r6[12];
            if (!(r8 === r10)) { block = 402; continue; }
            r8 = r6[13];
            if (!(r8 === r7)) { block = 402; continue; }
            r8 = r6[14];
            block = 582; continue;
          case 402:
            r16 = r6[15];
            if (!(r16 === r15)) { block = 456; continue; }
            r16 = r6[16];
            if (!(r16 === r14)) { block = 456; continue; }
            r16 = r6[17];
            if (!(r16 === r12)) { block = 456; continue; }
            r16 = r6[18];
            if (!(r16 === r11)) { block = 456; continue; }
            r16 = r6[19];
            if (!(r16 === r10)) { block = 456; continue; }
            r16 = r6[20];
            if (!(r16 === r7)) { block = 456; continue; }
            r16 = r6[21];
            block = 513; continue;
          case 456:
            r4 = make26493(r4);
            r0 = 15;
            r6[r0] = r15;
            r0 = 16;
            r6[r0] = r14;
            r0 = 17;
            r6[r0] = r12;
            r0 = 18;
            r6[r0] = r11;
            r0 = 19;
            r6[r0] = r10;
            r0 = 20;
            r6[r0] = r7;
            r0 = 21;
            r6[r0] = r4;
            r16 = r4;
          case 513:
            r4 = r13.map;
            r4 = Reflect.apply(r4, r13, [r16]);
            r0 = 7;
            r6[r0] = r15;
            r0 = 8;
            r6[r0] = r14;
            r0 = 9;
            r6[r0] = r13;
            r0 = 10;
            r6[r0] = r12;
            r0 = 11;
            r6[r0] = r11;
            r0 = 12;
            r6[r0] = r10;
            r0 = 13;
            r6[r0] = r7;
            r0 = 14;
            r6[r0] = r4;
            r8 = r4;
          case 582:
            r4 = r6[22];
            if (!(r4 === r9)) { block = 604; continue; }
            r4 = r6[23];
            if (!(r4 === r8)) { block = 604; continue; }
            r4 = r6[24];
            block = 666; continue;
          case 604:
            r7 = r5[5];
            r11 = r7.jsx;
            r7 = r5[2];
            r10 = r7.View;
            r7 = {style: null, children: null};
            r7.style = r9;
            r7.children = r8;
            r7 = Reflect.apply(r11, r2, [r10, r7]);
            r0 = 22;
            r6[r0] = r9;
            r0 = 23;
            r6[r0] = r8;
            r0 = 24;
            r6[r0] = r7;
            r4 = r7;
          case 666:
            return r4;
          case 668:
            r7 = r6[0];
            r4 = globalThis;
            r9 = H.globalValue("Symbol");
            r8 = r9.for;
            r4 = "react.memo_cache_sentinel";
            r4 = Reflect.apply(r8, r9, [r4]);
            if (r7 === r4) { block = 704; continue; }
            r4 = r6[0];
            block = 733; continue;
          case 704:
            r5 = r5[5];
            r8 = r5.jsx;
            r7 = r5.Fragment;
            r5 = {};
            r5 = Reflect.apply(r8, r2, [r7, r5]);
            r6[r1] = r5;
            r4 = r5;
          case 733:
            return r4;
        }
      }
    }, env);
  }

  // F26492 · _t
  function make26492(env) {
    return H.capture(function _t(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r1 = env.p;
      r2 = r1[5];
      r4 = r2.jsx;
      r1 = r1[3];
      r3 = r1.default;
      r1 = r5.hit;
      r0 = void 0;
      r6 = void 0;
      if (r1) {
        r2 = env;
        r1 = {color: null, fontWeight: "600"};
        r2 = r2[0];
        r1.color = r2;
        r6 = r1;
      }
      r2 = arg2;
      r1 = {style: null, children: null};
      r1.style = r6;
      r5 = r5.text;
      r1.children = r5;
      r1 = Reflect.apply(r4, r0, [r3, r1, r2]);
      return r1;
    }, env);
  }

  // F26493 · _t5
  function make26493(env) {
    return H.capture(function _t5(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r16 = env;
            r15 = H.scope(env);
            r3 = arg1;
            r15[0] = r3;
            r21 = env.p;
            r13 = r21[5];
            r6 = r13.jsxs;
            r18 = r21[2];
            r5 = r18.View;
            r4 = {style: null, children: null};
            r12 = r21[0];
            r11 = r21[1];
            r7 = r11[9];
            r2 = void 0;
            r7 = Reflect.apply(r12, r2, [r7]);
            r7 = r7.styles;
            r7 = r7.suggestionRow;
            r4.style = r7;
            r10 = r13.jsxs;
            r8 = r21[4];
            r9 = r8.default;
            r7 = r16[4];
            r17 = [];
            r17[0] = r7;
            r14 = r16[3];
            r0 = 2;
            r7 = arg2;
            r1 = r7 % r0;
            r0 = 1;
            r19 = void 0;
            if (!(r1 === r0)) { block = 141; continue; }
            r7 = {backgroundColor: null};
            r20 = r14.surface;
            r7.backgroundColor = r20;
            r19 = r7;
          case 141:
            r7 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r17[1] = r19;
            r7.style = r17;
            r23 = r3.title;
            r22 = r3.url;
            r17 = globalThis;
            r17 = H.globalValue("HermesInternal");
            r20 = r17.concat;
            r19 = "，";
            r17 = "";
            r17 = Reflect.apply(r20, r17, [r23, r19, r22]);
            r7.accessibilityLabel = r17;
            r17 = make33759(r15);
            r7.onPress = r17;
            r20 = r13.jsx;
            r19 = r21[7];
            r17 = r3.kind;
            if (r17) { block = 310; continue; }
            r23 = new RegExp("^[a-z][a-z0-9+.-]*:\\/\\/", "i");
            r22 = r23.test;
            r17 = r3.url;
            r17 = Reflect.apply(r22, r23, [r17]);
            r23 = "search";
            r22 = r23;
            if (!r17) { block = 315; continue; }
            r25 = new RegExp("[?&]q=|\\/search\\?", "i");
            r24 = r25.test;
            r17 = r3.url;
            r24 = Reflect.apply(r24, r25, [r17]);
            r17 = "url";
            if (!r24) { block = 305; continue; }
            r17 = r23;
          case 305:
            r22 = r17;
            block = 315; continue;
          case 310:
            r22 = r3.kind;
          case 315:
            r17 = {kind: null, color: null};
            r17.kind = r22;
            r22 = r14.textMuted;
            r17.color = r22;
            r19 = Reflect.apply(r20, r2, [r19, r17]);
            r17 = [];
            r17[0] = r19;
            r20 = r13.jsxs;
            r19 = r18.View;
            r18 = {style: null, children: null};
            r22 = r11[9];
            r22 = Reflect.apply(r12, r2, [r22]);
            r22 = r22.styles;
            r22 = r22.homeRowText;
            r18.style = r22;
            r22 = r13.jsx;
            r24 = r21[6];
            r21 = {text: null, query: null, color: null, hitColor: null, numberOfLines: 1, style: null};
            r23 = r3.title;
            r21.text = r23;
            r25 = r16[0];
            r21.query = r25;
            r23 = r14.text;
            r21.color = r23;
            r23 = r14.primary;
            r21.hitColor = r23;
            r23 = r11[9];
            r23 = Reflect.apply(r12, r2, [r23]);
            r23 = r23.styles;
            r23 = r23.homeRowTitle;
            r21.style = r23;
            r22 = Reflect.apply(r22, r2, [r24, r21]);
            r21 = [];
            r21[0] = r22;
            r23 = r13.jsx;
            r22 = {text: null, query: null, color: null, hitColor: null, numberOfLines: 1, style: null};
            r26 = r3.url;
            r22.text = r26;
            r22.query = r25;
            r25 = r14.textMuted;
            r22.color = r25;
            r25 = r14.primary;
            r22.hitColor = r25;
            r25 = r11[9];
            r25 = Reflect.apply(r12, r2, [r25]);
            r25 = r25.styles;
            r25 = r25.homeRowUrl;
            r22.style = r25;
            r22 = Reflect.apply(r23, r2, [r24, r22]);
            r21[1] = r22;
            r18.children = r21;
            r18 = Reflect.apply(r20, r2, [r19, r18]);
            r17[1] = r18;
            r7.children = r17;
            r9 = Reflect.apply(r10, r2, [r9, r7]);
            r7 = [];
            r7[0] = r9;
            r10 = r13.jsx;
            r9 = r8.default;
            r8 = {style: null, accessibilityRole: "button", accessibilityLabel: null, onPress: null, children: null};
            r17 = r11[9];
            r17 = Reflect.apply(r12, r2, [r17]);
            r17 = r17.styles;
            r17 = r17.suggestionFill;
            r8.style = r17;
            r16 = r16[5];
            r8.accessibilityLabel = r16;
            r15 = make33760(r15);
            r8.onPress = r15;
            r13 = r13.jsx;
            r11 = r11[8];
            r11 = Reflect.apply(r12, r2, [r11]);
            r12 = r11.IconArrowUpLeft16;
            r11 = {size: 16, color: null};
            r14 = r14.textMuted;
            r11.color = r14;
            r11 = Reflect.apply(r13, r2, [r12, r11]);
            r8.children = r11;
            r8 = Reflect.apply(r10, r2, [r9, r8]);
            r7[1] = r8;
            r4.children = r7;
            r3 = r3.url;
            r3 = Reflect.apply(r6, r2, [r5, r4, r3]);
            return r3;
        }
      }
    }, env);
  }

  // F33759 · onPress
  function make33759(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[1];
      const value2 = env[0];
      const get_url = value2.url;
      return value(get_url);
    }, env);
  }

  // F33760 · onPress
  function make33760(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      const get_url = value2.url;
      return value(get_url);
    }, env);
  }

  return make2282(void 0);
};
