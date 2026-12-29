// Metro 2041 · normalizeMarkdownTextInputStyle
module.exports = function(H) {
  // F2042
  function make2042(env) {
    return H.capture(function module2041(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.normalizeMarkdownTextInputStyle = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const global_Object2 = H.globalValue("Object");
      const get_freeze = global_Object2.freeze;
      const value3 = {strong: null, em: null, link: null, linkVariants: null, spoiler: null, h1: null, h2: null, h3: null, h4: null, h5: null, h6: null, list: null};
      const value4 = {color: void 0};
      value3.strong = value4;
      const value5 = {color: void 0};
      value3.em = value5;
      const value6 = {color: null, underline: true, backgroundColor: null};
      const get_processColor = imported.processColor;
      const value7 = dependencies[2];
      const imported2 = metroRequire(value7);
      const get_DEFAULT_LINK_COLOR = imported2.DEFAULT_LINK_COLOR;
      const value8 = get_processColor(get_DEFAULT_LINK_COLOR);
      value6.color = value8;
      const get_processColor2 = imported.processColor;
      const value9 = dependencies[2];
      const imported3 = metroRequire(value9);
      const get_DEFAULT_LINK_BG_COLOR = imported3.DEFAULT_LINK_BG_COLOR;
      const value10 = get_processColor2(get_DEFAULT_LINK_BG_COLOR);
      value6.backgroundColor = value10;
      value3.link = value6;
      const value11 = [];
      value3.linkVariants = value11;
      const value12 = {color: null, backgroundColor: null};
      const get_processColor3 = imported.processColor;
      const value13 = dependencies[2];
      const imported4 = metroRequire(value13);
      const get_DEFAULT_SPOILER_COLOR = imported4.DEFAULT_SPOILER_COLOR;
      const value14 = get_processColor3(get_DEFAULT_SPOILER_COLOR);
      value12.color = value14;
      const get_processColor4 = imported.processColor;
      const value15 = dependencies[2];
      const imported5 = metroRequire(value15);
      const get_DEFAULT_SPOILER_BG_COLOR = imported5.DEFAULT_SPOILER_BG_COLOR;
      const value16 = get_processColor4(get_DEFAULT_SPOILER_BG_COLOR);
      value12.backgroundColor = value16;
      value3.spoiler = value12;
      const value17 = dependencies[1];
      const imported6 = metroRequire(value17);
      const get_HEADING_DEFAULTS = imported6.HEADING_DEFAULTS;
      const get_h1 = get_HEADING_DEFAULTS.h1;
      const value18 = {fontSize: null, fontWeight: null, color: null};
      const get_fontSize = get_h1.fontSize;
      value18.fontSize = get_fontSize;
      const value19 = dependencies[1];
      const imported7 = metroRequire(value19);
      const get_DEFAULT_HEADING_FONT_WEIGHT = imported7.DEFAULT_HEADING_FONT_WEIGHT;
      value18.fontWeight = get_DEFAULT_HEADING_FONT_WEIGHT;
      const get_processColor5 = imported.processColor;
      const get_color = get_h1.color;
      const value20 = get_processColor5(get_color);
      value18.color = value20;
      value3.h1 = value18;
      const value21 = dependencies[1];
      const imported8 = metroRequire(value21);
      const get_HEADING_DEFAULTS2 = imported8.HEADING_DEFAULTS;
      const get_h2 = get_HEADING_DEFAULTS2.h2;
      const value22 = {fontSize: null, fontWeight: null, color: null};
      const get_fontSize2 = get_h2.fontSize;
      value22.fontSize = get_fontSize2;
      const value23 = dependencies[1];
      const imported9 = metroRequire(value23);
      const get_DEFAULT_HEADING_FONT_WEIGHT2 = imported9.DEFAULT_HEADING_FONT_WEIGHT;
      value22.fontWeight = get_DEFAULT_HEADING_FONT_WEIGHT2;
      const get_processColor6 = imported.processColor;
      const get_color2 = get_h2.color;
      const value24 = get_processColor6(get_color2);
      value22.color = value24;
      value3.h2 = value22;
      const value25 = dependencies[1];
      const imported10 = metroRequire(value25);
      const get_HEADING_DEFAULTS3 = imported10.HEADING_DEFAULTS;
      const get_h3 = get_HEADING_DEFAULTS3.h3;
      const value26 = {fontSize: null, fontWeight: null, color: null};
      const get_fontSize3 = get_h3.fontSize;
      value26.fontSize = get_fontSize3;
      const value27 = dependencies[1];
      const imported11 = metroRequire(value27);
      const get_DEFAULT_HEADING_FONT_WEIGHT3 = imported11.DEFAULT_HEADING_FONT_WEIGHT;
      value26.fontWeight = get_DEFAULT_HEADING_FONT_WEIGHT3;
      const get_processColor7 = imported.processColor;
      const get_color3 = get_h3.color;
      const value28 = get_processColor7(get_color3);
      value26.color = value28;
      value3.h3 = value26;
      const value29 = dependencies[1];
      const imported12 = metroRequire(value29);
      const get_HEADING_DEFAULTS4 = imported12.HEADING_DEFAULTS;
      const get_h4 = get_HEADING_DEFAULTS4.h4;
      const value30 = {fontSize: null, fontWeight: null, color: null};
      const get_fontSize4 = get_h4.fontSize;
      value30.fontSize = get_fontSize4;
      const value31 = dependencies[1];
      const imported13 = metroRequire(value31);
      const get_DEFAULT_HEADING_FONT_WEIGHT4 = imported13.DEFAULT_HEADING_FONT_WEIGHT;
      value30.fontWeight = get_DEFAULT_HEADING_FONT_WEIGHT4;
      const get_processColor8 = imported.processColor;
      const get_color4 = get_h4.color;
      const value32 = get_processColor8(get_color4);
      value30.color = value32;
      value3.h4 = value30;
      const value33 = dependencies[1];
      const imported14 = metroRequire(value33);
      const get_HEADING_DEFAULTS5 = imported14.HEADING_DEFAULTS;
      const get_h5 = get_HEADING_DEFAULTS5.h5;
      const value34 = {fontSize: null, fontWeight: null, color: null};
      const get_fontSize5 = get_h5.fontSize;
      value34.fontSize = get_fontSize5;
      const value35 = dependencies[1];
      const imported15 = metroRequire(value35);
      const get_DEFAULT_HEADING_FONT_WEIGHT5 = imported15.DEFAULT_HEADING_FONT_WEIGHT;
      value34.fontWeight = get_DEFAULT_HEADING_FONT_WEIGHT5;
      const get_processColor9 = imported.processColor;
      const get_color5 = get_h5.color;
      const value36 = get_processColor9(get_color5);
      value34.color = value36;
      value3.h5 = value34;
      const value37 = dependencies[1];
      const imported16 = metroRequire(value37);
      const get_HEADING_DEFAULTS6 = imported16.HEADING_DEFAULTS;
      const get_h6 = get_HEADING_DEFAULTS6.h6;
      const value38 = {fontSize: null, fontWeight: null, color: null};
      const get_fontSize6 = get_h6.fontSize;
      value38.fontSize = get_fontSize6;
      const value39 = dependencies[1];
      const imported17 = metroRequire(value39);
      const get_DEFAULT_HEADING_FONT_WEIGHT6 = imported17.DEFAULT_HEADING_FONT_WEIGHT;
      value38.fontWeight = get_DEFAULT_HEADING_FONT_WEIGHT6;
      const get_processColor10 = imported.processColor;
      const get_color6 = get_h6.color;
      const value40 = get_processColor10(get_color6);
      value38.color = value40;
      value3.h6 = value38;
      const value41 = {itemSpacing: 0};
      value3.list = value41;
      const value42 = Reflect.apply(get_freeze, global_Object2, [value3]);
      scope[2] = value42;
      scope[3] = make14432(scope);
      exports.normalizeMarkdownTextInputStyle = make14433(scope);
      return void 0;
    }, env);
  }

  // F14432 · normalizeHeadingStyle
  function make14432(env) {
    return H.capture(function normalizeHeadingStyle(arg1, arg2) {
      "use strict";
    }, env);
  }

  // F14433 · normalizeMarkdownTextInputStyle
  function make14433(env) {
    return H.capture(function normalizeMarkdownTextInputStyle(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r7 = arg1;
            if (!r7) { block = 1462; continue; }
            r5 = globalThis;
            r6 = H.globalValue("Object");
            r5 = r6.keys;
            r5 = Reflect.apply(r5, r6, [r7]);
            r5 = r5.length;
            r0 = 0;
            if (r5 === r0) { block = 1462; continue; }
            r5 = r4[4];
            if (!(r7 === r5)) { block = 62; continue; }
            r5 = r4[5];
            if (r5) { block = 1460; continue; }
          case 62:
            r14 = r7.link;
            r8 = r4[2];
            r9 = r8.link;
            r12 = r4[0];
            r10 = r4[1];
            r6 = r10[3];
            r1 = void 0;
            r6 = Reflect.apply(r12, r1, [r6]);
            r11 = r6.normalizeColor;
            r2 = null;
            r3 = r14 == r2;
            r6 = void 0;
            if (r3) { block = 119; continue; }
            r6 = r14.color;
          case 119:
            r6 = Reflect.apply(r11, r1, [r6]);
            if (!(r6 == r2)) { block = 133; continue; }
            r6 = r9.color;
          case 133:
            r11 = {color: null, underline: null, backgroundColor: null};
            r11.color = r6;
            r3 = r14 == r2;
            r6 = void 0;
            if (r3) { block = 162; continue; }
            r6 = r14.underline;
          case 162:
            if (!(r6 == r2)) { block = 172; continue; }
            r6 = r9.underline;
          case 172:
            r11.underline = r6;
            r6 = r10[3];
            r6 = Reflect.apply(r12, r1, [r6]);
            r13 = r6.normalizeColor;
            r3 = r14 == r2;
            r6 = void 0;
            if (r3) { block = 205; continue; }
            r6 = r14.backgroundColor;
          case 205:
            r6 = Reflect.apply(r13, r1, [r6]);
            if (!(r6 == r2)) { block = 219; continue; }
            r6 = r9.backgroundColor;
          case 219:
            r9 = H.scope(env);
            r11.backgroundColor = r6;
            r9[0] = r11;
            r6 = r10[3];
            r6 = Reflect.apply(r12, r1, [r6]);
            r15 = r6.normalizeColor;
            r6 = r7.strong;
            r3 = r6 == r2;
            r14 = void 0;
            if (r3) { block = 265; continue; }
            r14 = r6.color;
          case 265:
            r6 = {strong: null, em: null, link: null, linkVariants: null, spoiler: null, h1: null, h2: null, h3: null, h4: null, h5: null, h6: null, list: null};
            r13 = {color: null};
            r14 = Reflect.apply(r15, r1, [r14]);
            r13.color = r14;
            r6.strong = r13;
            r13 = r10[3];
            r13 = Reflect.apply(r12, r1, [r13]);
            r15 = r13.normalizeColor;
            r13 = r7.em;
            r3 = r13 == r2;
            r14 = void 0;
            if (r3) { block = 329; continue; }
            r14 = r13.color;
          case 329:
            r13 = {color: null};
            r14 = Reflect.apply(r15, r1, [r14]);
            r13.color = r14;
            r6.em = r13;
            r6.link = r11;
            r11 = r10[4];
            r11 = Reflect.apply(r12, r1, [r11]);
            r13 = r11.normalizeLinkVariantEntries;
            r11 = r7.linkVariants;
            r13 = Reflect.apply(r13, r1, [r11]);
            r11 = r13.map;
            r9 = make25177(r9);
            r9 = Reflect.apply(r11, r13, [r9]);
            r6.linkVariants = r9;
            r9 = r10[3];
            r9 = Reflect.apply(r12, r1, [r9]);
            r11 = r9.normalizeColor;
            r13 = r7.spoiler;
            r3 = r13 == r2;
            r9 = void 0;
            if (r3) { block = 432; continue; }
            r9 = r13.color;
          case 432:
            r11 = Reflect.apply(r11, r1, [r9]);
            if (!(r11 == r2)) { block = 452; continue; }
            r9 = r8.spoiler;
            r11 = r9.color;
          case 452:
            r9 = {color: null, backgroundColor: null};
            r9.color = r11;
            r11 = r10[3];
            r11 = Reflect.apply(r12, r1, [r11]);
            r13 = r11.normalizeColor;
            r14 = r7.spoiler;
            r3 = r14 == r2;
            r11 = void 0;
            if (r3) { block = 497; continue; }
            r11 = r14.backgroundColor;
          case 497:
            r11 = Reflect.apply(r13, r1, [r11]);
            if (!(r11 == r2)) { block = 517; continue; }
            r13 = r8.spoiler;
            r11 = r13.backgroundColor;
          case 517:
            r9.backgroundColor = r11;
            r6.spoiler = r9;
            r9 = r4[3];
            r16 = r7.h1;
            if (typeof r9 === "function") { block = 553; continue; }
            r17 = "Trying to call a non-function";
            r11 = H.invalid(r17);
          case 553:
            r14 = r8.h1;
            r3 = r16 == r2;
            r13 = void 0;
            if (r3) { block = 573; continue; }
            r13 = r16.fontSize;
          case 573:
            if (!(r13 == r2)) { block = 582; continue; }
            r13 = r14.fontSize;
          case 582:
            r11 = {fontSize: null, fontWeight: null, color: null};
            r11.fontSize = r13;
            r3 = r16 == r2;
            r13 = void 0;
            if (r3) { block = 610; continue; }
            r13 = r16.fontWeight;
          case 610:
            if (!(r13 == r2)) { block = 619; continue; }
            r13 = r14.fontWeight;
          case 619:
            r11.fontWeight = r13;
            r13 = r10[3];
            r13 = Reflect.apply(r12, r1, [r13]);
            r15 = r13.normalizeColor;
            r3 = r16 == r2;
            r13 = void 0;
            if (r3) { block = 652; continue; }
            r13 = r16.color;
          case 652:
            r13 = Reflect.apply(r15, r1, [r13]);
            if (!(r13 == r2)) { block = 666; continue; }
            r13 = r14.color;
          case 666:
            r11.color = r13;
            r6.h1 = r11;
            r16 = r7.h2;
            if (typeof r9 === "function") { block = 698; continue; }
            r17 = "Trying to call a non-function";
            r11 = H.invalid(r17);
          case 698:
            r14 = r8.h2;
            r3 = r16 == r2;
            r13 = void 0;
            if (r3) { block = 718; continue; }
            r13 = r16.fontSize;
          case 718:
            if (!(r13 == r2)) { block = 727; continue; }
            r13 = r14.fontSize;
          case 727:
            r11 = {fontSize: null, fontWeight: null, color: null};
            r11.fontSize = r13;
            r3 = r16 == r2;
            r13 = void 0;
            if (r3) { block = 755; continue; }
            r13 = r16.fontWeight;
          case 755:
            if (!(r13 == r2)) { block = 764; continue; }
            r13 = r14.fontWeight;
          case 764:
            r11.fontWeight = r13;
            r13 = r10[3];
            r13 = Reflect.apply(r12, r1, [r13]);
            r15 = r13.normalizeColor;
            r3 = r16 == r2;
            r13 = void 0;
            if (r3) { block = 797; continue; }
            r13 = r16.color;
          case 797:
            r13 = Reflect.apply(r15, r1, [r13]);
            if (!(r13 == r2)) { block = 811; continue; }
            r13 = r14.color;
          case 811:
            r11.color = r13;
            r6.h2 = r11;
            r16 = r7.h3;
            if (typeof r9 === "function") { block = 843; continue; }
            r17 = "Trying to call a non-function";
            r11 = H.invalid(r17);
          case 843:
            r14 = r8.h3;
            r3 = r16 == r2;
            r13 = void 0;
            if (r3) { block = 863; continue; }
            r13 = r16.fontSize;
          case 863:
            if (!(r13 == r2)) { block = 872; continue; }
            r13 = r14.fontSize;
          case 872:
            r11 = {fontSize: null, fontWeight: null, color: null};
            r11.fontSize = r13;
            r3 = r16 == r2;
            r13 = void 0;
            if (r3) { block = 900; continue; }
            r13 = r16.fontWeight;
          case 900:
            if (!(r13 == r2)) { block = 909; continue; }
            r13 = r14.fontWeight;
          case 909:
            r11.fontWeight = r13;
            r13 = r10[3];
            r13 = Reflect.apply(r12, r1, [r13]);
            r15 = r13.normalizeColor;
            r3 = r16 == r2;
            r13 = void 0;
            if (r3) { block = 942; continue; }
            r13 = r16.color;
          case 942:
            r13 = Reflect.apply(r15, r1, [r13]);
            if (!(r13 == r2)) { block = 956; continue; }
            r13 = r14.color;
          case 956:
            r11.color = r13;
            r6.h3 = r11;
            r16 = r7.h4;
            if (typeof r9 === "function") { block = 988; continue; }
            r17 = "Trying to call a non-function";
            r11 = H.invalid(r17);
          case 988:
            r14 = r8.h4;
            r3 = r16 == r2;
            r13 = void 0;
            if (r3) { block = 1008; continue; }
            r13 = r16.fontSize;
          case 1008:
            if (!(r13 == r2)) { block = 1017; continue; }
            r13 = r14.fontSize;
          case 1017:
            r11 = {fontSize: null, fontWeight: null, color: null};
            r11.fontSize = r13;
            r3 = r16 == r2;
            r13 = void 0;
            if (r3) { block = 1045; continue; }
            r13 = r16.fontWeight;
          case 1045:
            if (!(r13 == r2)) { block = 1054; continue; }
            r13 = r14.fontWeight;
          case 1054:
            r11.fontWeight = r13;
            r13 = r10[3];
            r13 = Reflect.apply(r12, r1, [r13]);
            r15 = r13.normalizeColor;
            r3 = r16 == r2;
            r13 = void 0;
            if (r3) { block = 1087; continue; }
            r13 = r16.color;
          case 1087:
            r13 = Reflect.apply(r15, r1, [r13]);
            if (!(r13 == r2)) { block = 1101; continue; }
            r13 = r14.color;
          case 1101:
            r11.color = r13;
            r6.h4 = r11;
            r16 = r7.h5;
            if (typeof r9 === "function") { block = 1133; continue; }
            r17 = "Trying to call a non-function";
            r11 = H.invalid(r17);
          case 1133:
            r14 = r8.h5;
            r3 = r16 == r2;
            r13 = void 0;
            if (r3) { block = 1153; continue; }
            r13 = r16.fontSize;
          case 1153:
            if (!(r13 == r2)) { block = 1162; continue; }
            r13 = r14.fontSize;
          case 1162:
            r11 = {fontSize: null, fontWeight: null, color: null};
            r11.fontSize = r13;
            r3 = r16 == r2;
            r13 = void 0;
            if (r3) { block = 1190; continue; }
            r13 = r16.fontWeight;
          case 1190:
            if (!(r13 == r2)) { block = 1199; continue; }
            r13 = r14.fontWeight;
          case 1199:
            r11.fontWeight = r13;
            r13 = r10[3];
            r13 = Reflect.apply(r12, r1, [r13]);
            r15 = r13.normalizeColor;
            r3 = r16 == r2;
            r13 = void 0;
            if (r3) { block = 1232; continue; }
            r13 = r16.color;
          case 1232:
            r13 = Reflect.apply(r15, r1, [r13]);
            if (!(r13 == r2)) { block = 1246; continue; }
            r13 = r14.color;
          case 1246:
            r11.color = r13;
            r6.h5 = r11;
            r13 = r7.h6;
            if (typeof r9 === "function") { block = 1278; continue; }
            r17 = "Trying to call a non-function";
            r9 = H.invalid(r17);
          case 1278:
            r11 = r8.h6;
            r3 = r13 == r2;
            r14 = void 0;
            if (r3) { block = 1298; continue; }
            r14 = r13.fontSize;
          case 1298:
            if (!(r14 == r2)) { block = 1307; continue; }
            r14 = r11.fontSize;
          case 1307:
            r9 = {fontSize: null, fontWeight: null, color: null};
            r9.fontSize = r14;
            r3 = r13 == r2;
            r14 = void 0;
            if (r3) { block = 1335; continue; }
            r14 = r13.fontWeight;
          case 1335:
            if (!(r14 == r2)) { block = 1344; continue; }
            r14 = r11.fontWeight;
          case 1344:
            r9.fontWeight = r14;
            r10 = r10[3];
            r10 = Reflect.apply(r12, r1, [r10]);
            r12 = r10.normalizeColor;
            r3 = r13 == r2;
            r10 = void 0;
            if (r3) { block = 1377; continue; }
            r10 = r13.color;
          case 1377:
            r10 = Reflect.apply(r12, r1, [r10]);
            if (!(r10 == r2)) { block = 1391; continue; }
            r10 = r11.color;
          case 1391:
            r9.color = r10;
            r6.h6 = r9;
            r10 = r7.list;
            r3 = r10 == r2;
            r9 = void 0;
            if (r3) { block = 1420; continue; }
            r9 = r10.itemSpacing;
          case 1420:
            if (!(r9 == r2)) { block = 1436; continue; }
            r8 = r8.list;
            r9 = r8.itemSpacing;
          case 1436:
            r8 = {itemSpacing: null};
            r8.itemSpacing = r9;
            r6.list = r8;
            r4[4] = r7;
            r4[5] = r6;
            return r6;
          case 1460:
            return r5;
          case 1462:
            r4 = r4[2];
            return r4;
        }
      }
    }, env);
  }

  // F25177
  function make25177(env) {
    return H.capture(function fn25177(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r6 = arg1;
      r3 = H.begin(r6);
      r4 = r6;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r5 = r3;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r9 = env;
      r3 = {pattern: null, color: null, underline: null, backgroundColor: null};
      r3.pattern = r5;
      r5 = env.p;
      r7 = r5[0];
      r6 = r5[1];
      r8 = r6[3];
      r8 = Reflect.apply(r7, r1, [r8]);
      r10 = r8.normalizeColor;
      r8 = r4.color;
      r8 = Reflect.apply(r10, r1, [r8]);
      r0 = null;
      if (!(!(r8 == r0))) {
        r10 = r9[0];
        r8 = r10.color;
      }
      r3.color = r8;
      r8 = r4.underline;
      if (!(!(r8 == r0))) {
        r9 = r9[0];
        r8 = r9.underline;
      }
      r3.underline = r8;
      r6 = r6[3];
      r6 = Reflect.apply(r7, r1, [r6]);
      r6 = r6.normalizeColor;
      r4 = r4.backgroundColor;
      r4 = Reflect.apply(r6, r1, [r4]);
      if (!(!(r4 == r0))) {
        r5 = r5[2];
        r5 = r5.link;
        r4 = r5.backgroundColor;
      }
      r3.backgroundColor = r4;
      return r3;
    }, env);
  }

  return make2042(void 0);
};
