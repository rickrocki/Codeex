// Metro 2055 · normalizeMarkdownStyle
module.exports = function(H) {
  // F2056
  function make2056(env) {
    return H.capture(function module2055(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.normalizeMarkdownStyle = void 0;
      const value2 = dependencies[0];
      metroRequire(value2);
      const value3 = dependencies[1];
      const imported = metroRequire(value3);
      const get_normalizeColor = imported.normalizeColor;
      const value4 = get_normalizeColor("#1F2937");
      const value5 = dependencies[1];
      const imported2 = metroRequire(value5);
      const get_normalizeColor2 = imported2.normalizeColor;
      const value6 = get_normalizeColor2("#F3F4F6");
      const value7 = {keyword: null, operatorColor: null, punctuation: null, string: null, number: null, constant: null, comment: null, function: null, type: null, variable: null, property: null, tag: null, attribute: null, embedded: null};
      const value8 = dependencies[1];
      const imported3 = metroRequire(value8);
      const get_normalizeColor3 = imported3.normalizeColor;
      const value9 = get_normalizeColor3("#FF7B72");
      value7.keyword = value9;
      value7.operatorColor = value6;
      value7.punctuation = value6;
      const value10 = dependencies[1];
      const imported4 = metroRequire(value10);
      const get_normalizeColor4 = imported4.normalizeColor;
      const value11 = get_normalizeColor4("#A5D6FF");
      value7.string = value11;
      const value12 = dependencies[1];
      const imported5 = metroRequire(value12);
      const get_normalizeColor5 = imported5.normalizeColor;
      const value13 = get_normalizeColor5("#79C0FF");
      value7.number = value13;
      const value14 = dependencies[1];
      const imported6 = metroRequire(value14);
      const get_normalizeColor6 = imported6.normalizeColor;
      const value15 = get_normalizeColor6("#79C0FF");
      value7.constant = value15;
      const value16 = dependencies[1];
      const imported7 = metroRequire(value16);
      const get_normalizeColor7 = imported7.normalizeColor;
      const value17 = get_normalizeColor7("#8B949E");
      value7.comment = value17;
      const value18 = dependencies[1];
      const imported8 = metroRequire(value18);
      const get_normalizeColor8 = imported8.normalizeColor;
      const value19 = get_normalizeColor8("#D2A8FF");
      value7.function = value19;
      const value20 = dependencies[1];
      const imported9 = metroRequire(value20);
      const get_normalizeColor9 = imported9.normalizeColor;
      const value21 = get_normalizeColor9("#FFA657");
      value7.type = value21;
      value7.variable = value6;
      const value22 = dependencies[1];
      const imported10 = metroRequire(value22);
      const get_normalizeColor10 = imported10.normalizeColor;
      const value23 = get_normalizeColor10("#79C0FF");
      value7.property = value23;
      const value24 = dependencies[1];
      const imported11 = metroRequire(value24);
      const get_normalizeColor11 = imported11.normalizeColor;
      const value25 = get_normalizeColor11("#7EE787");
      value7.tag = value25;
      const value26 = dependencies[1];
      const imported12 = metroRequire(value26);
      const get_normalizeColor12 = imported12.normalizeColor;
      const value27 = get_normalizeColor12("#79C0FF");
      value7.attribute = value27;
      value7.embedded = value6;
      scope[2] = value7;
      const global_Set = H.globalValue("Set");
      const value28 = ["operatorColor", "punctuation", "variable", "embedded"];
      const value29 = Reflect.construct(global_Set, [value28]);
      const value30 = H.isObject(value29) ? value29 : void 0;
      scope[3] = value30;
      const value31 = {operatorColor: "operator"};
      scope[4] = value31;
      const value32 = {fontFamily: "sans-serif", fontWeight: null, marginTop: 0, marginBottom: 8, textAlign: "auto"};
      const value33 = dependencies[2];
      const imported13 = metroRequire(value33);
      const get_DEFAULT_HEADING_FONT_WEIGHT = imported13.DEFAULT_HEADING_FONT_WEIGHT;
      value32.fontWeight = get_DEFAULT_HEADING_FONT_WEIGHT;
      const global_Object2 = H.globalValue("Object");
      const get_freeze = global_Object2.freeze;
      const value34 = {paragraph: null, h1: null, h2: null, h3: null, h4: null, h5: null, h6: null, blockquote: null, list: null, codeBlock: null, link: null, linkVariants: null, strong: null, em: null, strikethrough: null, underline: null, code: null, image: null, video: null, inlineImage: null, thematicBreak: null, table: null, math: null, inlineMath: null, taskList: null, spoiler: null, superscript: null, subscript: null, highlight: null};
      const value35 = {fontSize: 16, fontFamily: "sans-serif", fontWeight: "", color: null, lineHeight: 26, marginTop: 0, marginBottom: 16, textAlign: "auto"};
      value35.color = value4;
      value34.paragraph = value35;
      const value36 = {};
      H.spread(value36, value32);
      const value37 = dependencies[2];
      const imported14 = metroRequire(value37);
      const get_HEADING_DEFAULTS = imported14.HEADING_DEFAULTS;
      const get_h1 = get_HEADING_DEFAULTS.h1;
      const get_fontSize = get_h1.fontSize;
      H.own(value36, "fontSize", get_fontSize);
      const value38 = dependencies[1];
      const imported15 = metroRequire(value38);
      const get_normalizeColor13 = imported15.normalizeColor;
      const value39 = dependencies[2];
      const imported16 = metroRequire(value39);
      const get_HEADING_DEFAULTS2 = imported16.HEADING_DEFAULTS;
      const get_h12 = get_HEADING_DEFAULTS2.h1;
      const get_color = get_h12.color;
      const value40 = get_normalizeColor13(get_color);
      H.own(value36, "color", value40);
      H.own(value36, "lineHeight", 38);
      value34.h1 = value36;
      const value41 = {};
      H.spread(value41, value32);
      const value42 = dependencies[2];
      const imported17 = metroRequire(value42);
      const get_HEADING_DEFAULTS3 = imported17.HEADING_DEFAULTS;
      const get_h2 = get_HEADING_DEFAULTS3.h2;
      const get_fontSize2 = get_h2.fontSize;
      H.own(value41, "fontSize", get_fontSize2);
      const value43 = dependencies[1];
      const imported18 = metroRequire(value43);
      const get_normalizeColor14 = imported18.normalizeColor;
      const value44 = dependencies[2];
      const imported19 = metroRequire(value44);
      const get_HEADING_DEFAULTS4 = imported19.HEADING_DEFAULTS;
      const get_h22 = get_HEADING_DEFAULTS4.h2;
      const get_color2 = get_h22.color;
      const value45 = get_normalizeColor14(get_color2);
      H.own(value41, "color", value45);
      H.own(value41, "lineHeight", 32);
      value34.h2 = value41;
      const value46 = {};
      H.spread(value46, value32);
      const value47 = dependencies[2];
      const imported20 = metroRequire(value47);
      const get_HEADING_DEFAULTS5 = imported20.HEADING_DEFAULTS;
      const get_h3 = get_HEADING_DEFAULTS5.h3;
      const get_fontSize3 = get_h3.fontSize;
      H.own(value46, "fontSize", get_fontSize3);
      const value48 = dependencies[1];
      const imported21 = metroRequire(value48);
      const get_normalizeColor15 = imported21.normalizeColor;
      const value49 = dependencies[2];
      const imported22 = metroRequire(value49);
      const get_HEADING_DEFAULTS6 = imported22.HEADING_DEFAULTS;
      const get_h32 = get_HEADING_DEFAULTS6.h3;
      const get_color3 = get_h32.color;
      const value50 = get_normalizeColor15(get_color3);
      H.own(value46, "color", value50);
      H.own(value46, "lineHeight", 28);
      value34.h3 = value46;
      const value51 = {};
      H.spread(value51, value32);
      const value52 = dependencies[2];
      const imported23 = metroRequire(value52);
      const get_HEADING_DEFAULTS7 = imported23.HEADING_DEFAULTS;
      const get_h4 = get_HEADING_DEFAULTS7.h4;
      const get_fontSize4 = get_h4.fontSize;
      H.own(value51, "fontSize", get_fontSize4);
      const value53 = dependencies[1];
      const imported24 = metroRequire(value53);
      const get_normalizeColor16 = imported24.normalizeColor;
      const value54 = dependencies[2];
      const imported25 = metroRequire(value54);
      const get_HEADING_DEFAULTS8 = imported25.HEADING_DEFAULTS;
      const get_h42 = get_HEADING_DEFAULTS8.h4;
      const get_color4 = get_h42.color;
      const value55 = get_normalizeColor16(get_color4);
      H.own(value51, "color", value55);
      H.own(value51, "lineHeight", 26);
      value34.h4 = value51;
      const value56 = {};
      H.spread(value56, value32);
      const value57 = dependencies[2];
      const imported26 = metroRequire(value57);
      const get_HEADING_DEFAULTS9 = imported26.HEADING_DEFAULTS;
      const get_h5 = get_HEADING_DEFAULTS9.h5;
      const get_fontSize5 = get_h5.fontSize;
      H.own(value56, "fontSize", get_fontSize5);
      const value58 = dependencies[1];
      const imported27 = metroRequire(value58);
      const get_normalizeColor17 = imported27.normalizeColor;
      const value59 = dependencies[2];
      const imported28 = metroRequire(value59);
      const get_HEADING_DEFAULTS10 = imported28.HEADING_DEFAULTS;
      const get_h52 = get_HEADING_DEFAULTS10.h5;
      const get_color5 = get_h52.color;
      const value60 = get_normalizeColor17(get_color5);
      H.own(value56, "color", value60);
      H.own(value56, "lineHeight", 24);
      value34.h5 = value56;
      const value61 = {};
      H.spread(value61, value32);
      const value62 = dependencies[2];
      const imported29 = metroRequire(value62);
      const get_HEADING_DEFAULTS11 = imported29.HEADING_DEFAULTS;
      const get_h6 = get_HEADING_DEFAULTS11.h6;
      const get_fontSize6 = get_h6.fontSize;
      H.own(value61, "fontSize", get_fontSize6);
      const value63 = dependencies[1];
      const imported30 = metroRequire(value63);
      const get_normalizeColor18 = imported30.normalizeColor;
      const value64 = dependencies[2];
      const imported31 = metroRequire(value64);
      const get_HEADING_DEFAULTS12 = imported31.HEADING_DEFAULTS;
      const get_h62 = get_HEADING_DEFAULTS12.h6;
      const get_color6 = get_h62.color;
      const value65 = get_normalizeColor18(get_color6);
      H.own(value61, "color", value65);
      H.own(value61, "lineHeight", 22);
      value34.h6 = value61;
      const value66 = {fontSize: 16, fontFamily: "sans-serif", fontWeight: "", color: null, lineHeight: 26, marginTop: 0, marginBottom: 16, borderColor: null, borderWidth: 3, gapWidth: 16, backgroundColor: null, borderRadius: 0, padding: 0, admonitions: null};
      const value67 = dependencies[1];
      const imported32 = metroRequire(value67);
      const get_normalizeColor19 = imported32.normalizeColor;
      const value68 = get_normalizeColor19("#4B5563");
      value66.color = value68;
      const value69 = dependencies[1];
      const imported33 = metroRequire(value69);
      const get_normalizeColor20 = imported33.normalizeColor;
      const value70 = get_normalizeColor20("#D1D5DB");
      value66.borderColor = value70;
      const value71 = dependencies[1];
      const imported34 = metroRequire(value71);
      const get_normalizeColor21 = imported34.normalizeColor;
      const value72 = get_normalizeColor21("#F9FAFB");
      value66.backgroundColor = value72;
      const value73 = dependencies[3];
      const imported35 = metroRequire(value73);
      const get_resolveAdmonitionColors = imported35.resolveAdmonitionColors;
      const value74 = get_resolveAdmonitionColors(void 0);
      value66.admonitions = value74;
      value34.blockquote = value66;
      const value75 = {fontSize: 16, fontFamily: "sans-serif", fontWeight: "", color: null, lineHeight: 26, marginTop: 0, marginBottom: 16, bulletColor: null, bulletSize: 6, markerMinWidth: 0, markerColor: null, markerFontWeight: "500", gapWidth: 12, marginLeft: 24, itemSpacing: 0};
      value75.color = value4;
      const value76 = dependencies[1];
      const imported36 = metroRequire(value76);
      const get_normalizeColor22 = imported36.normalizeColor;
      const value77 = get_normalizeColor22("#6B7280");
      value75.bulletColor = value77;
      const value78 = dependencies[1];
      const imported37 = metroRequire(value78);
      const get_normalizeColor23 = imported37.normalizeColor;
      const value79 = get_normalizeColor23("#6B7280");
      value75.markerColor = value79;
      value34.list = value75;
      const value80 = {fontSize: 14, fontFamily: "monospace", fontWeight: "", color: null, lineHeight: 22, marginTop: 0, marginBottom: 16, backgroundColor: null, borderColor: null, borderRadius: 8, borderWidth: 1, padding: 16, syntaxColors: null, wrap: true};
      value80.color = value6;
      const value81 = dependencies[1];
      const imported38 = metroRequire(value81);
      const get_normalizeColor24 = imported38.normalizeColor;
      const value82 = get_normalizeColor24("#1F2937");
      value80.backgroundColor = value82;
      const value83 = dependencies[1];
      const imported39 = metroRequire(value83);
      const get_normalizeColor25 = imported39.normalizeColor;
      const value84 = get_normalizeColor25("#374151");
      value80.borderColor = value84;
      const value85 = {};
      H.spread(value85, value7);
      value80.syntaxColors = value85;
      value34.codeBlock = value80;
      const value86 = {fontFamily: "", color: null, underline: true, backgroundColor: null};
      const value87 = dependencies[1];
      const imported40 = metroRequire(value87);
      const get_normalizeColor26 = imported40.normalizeColor;
      const value88 = get_normalizeColor26("#2563EB");
      value86.color = value88;
      const value89 = dependencies[1];
      const imported41 = metroRequire(value89);
      const get_normalizeColor27 = imported41.normalizeColor;
      const value90 = get_normalizeColor27("transparent");
      value86.backgroundColor = value90;
      value34.link = value86;
      const value91 = [];
      value34.linkVariants = value91;
      const value92 = {fontFamily: "", fontWeight: "bold", color: void 0};
      value34.strong = value92;
      const value93 = {fontFamily: "", fontStyle: "italic", color: void 0};
      value34.em = value93;
      const value94 = {color: null};
      const value95 = dependencies[1];
      const imported42 = metroRequire(value95);
      const get_normalizeColor28 = imported42.normalizeColor;
      const value96 = get_normalizeColor28("#9CA3AF");
      value94.color = value96;
      value34.strikethrough = value94;
      const value97 = {color: null};
      value97.color = value4;
      value34.underline = value97;
      const value98 = {fontFamily: "", fontSize: 0, color: null, backgroundColor: null, borderColor: null};
      const value99 = dependencies[1];
      const imported43 = metroRequire(value99);
      const get_normalizeColor29 = imported43.normalizeColor;
      const value100 = get_normalizeColor29("#E01E5A");
      value98.color = value100;
      const value101 = dependencies[1];
      const imported44 = metroRequire(value101);
      const get_normalizeColor30 = imported44.normalizeColor;
      const value102 = get_normalizeColor30("#FDF2F4");
      value98.backgroundColor = value102;
      const value103 = dependencies[1];
      const imported45 = metroRequire(value103);
      const get_normalizeColor31 = imported45.normalizeColor;
      const value104 = get_normalizeColor31("#F8D7DA");
      value98.borderColor = value104;
      value34.code = value98;
      const value105 = {height: 200, maxHeight: 0, aspectRatio: 0, resizeMode: "", borderRadius: 8, marginTop: 0, marginBottom: 16};
      value34.image = value105;
      const value106 = {marginTop: 0, marginBottom: 16, borderRadius: 8, aspectRatio: 1.7777777777777777, backgroundColor: null};
      const value107 = dependencies[1];
      const imported46 = metroRequire(value107);
      const get_normalizeColor32 = imported46.normalizeColor;
      const value108 = get_normalizeColor32("#000000");
      value106.backgroundColor = value108;
      value34.video = value106;
      const value109 = {size: 20};
      value34.inlineImage = value109;
      const value110 = {color: null, height: 1, marginTop: 24, marginBottom: 24};
      const value111 = dependencies[1];
      const imported47 = metroRequire(value111);
      const get_normalizeColor33 = imported47.normalizeColor;
      const value112 = get_normalizeColor33("#E5E7EB");
      value110.color = value112;
      value34.thematicBreak = value110;
      const value113 = {fontSize: 14, fontFamily: "sans-serif", fontWeight: "", color: null, marginTop: 0, marginBottom: 16, lineHeight: 22, headerFontFamily: "", headerBackgroundColor: null, headerTextColor: null, rowEvenBackgroundColor: null, rowOddBackgroundColor: null, borderColor: null, borderWidth: 1, borderRadius: 6, cellPaddingHorizontal: 12, cellPaddingVertical: 8, horizontalOverflow: 0, align: ""};
      value113.color = value4;
      const value114 = dependencies[1];
      const imported48 = metroRequire(value114);
      const get_normalizeColor34 = imported48.normalizeColor;
      const value115 = get_normalizeColor34("#F3F4F6");
      value113.headerBackgroundColor = value115;
      const value116 = dependencies[1];
      const imported49 = metroRequire(value116);
      const get_normalizeColor35 = imported49.normalizeColor;
      const value117 = get_normalizeColor35("#111827");
      value113.headerTextColor = value117;
      const value118 = dependencies[1];
      const imported50 = metroRequire(value118);
      const get_normalizeColor36 = imported50.normalizeColor;
      const value119 = get_normalizeColor36("#FFFFFF");
      value113.rowEvenBackgroundColor = value119;
      const value120 = dependencies[1];
      const imported51 = metroRequire(value120);
      const get_normalizeColor37 = imported51.normalizeColor;
      const value121 = get_normalizeColor37("#F9FAFB");
      value113.rowOddBackgroundColor = value121;
      const value122 = dependencies[1];
      const imported52 = metroRequire(value122);
      const get_normalizeColor38 = imported52.normalizeColor;
      const value123 = get_normalizeColor38("#E5E7EB");
      value113.borderColor = value123;
      value34.table = value113;
      const value124 = {fontSize: 20, color: null, backgroundColor: null, padding: 12, marginTop: 0, marginBottom: 16, textAlign: "center"};
      value124.color = value4;
      const value125 = dependencies[1];
      const imported53 = metroRequire(value125);
      const get_normalizeColor39 = imported53.normalizeColor;
      const value126 = get_normalizeColor39("#F3F4F6");
      value124.backgroundColor = value126;
      value34.math = value124;
      const value127 = {color: null};
      value127.color = value4;
      value34.inlineMath = value127;
      const value128 = {checkedColor: null, borderColor: null, checkboxSize: 14, checkboxBorderRadius: 3, checkmarkColor: null, checkedTextColor: null, checkedStrikethrough: false};
      const value129 = dependencies[1];
      const imported54 = metroRequire(value129);
      const get_normalizeColor40 = imported54.normalizeColor;
      const value130 = get_normalizeColor40("#2196F3");
      value128.checkedColor = value130;
      const value131 = dependencies[1];
      const imported55 = metroRequire(value131);
      const get_normalizeColor41 = imported55.normalizeColor;
      const value132 = get_normalizeColor41("#9E9E9E");
      value128.borderColor = value132;
      const value133 = dependencies[1];
      const imported56 = metroRequire(value133);
      const get_normalizeColor42 = imported56.normalizeColor;
      const value134 = get_normalizeColor42("#FFFFFF");
      value128.checkmarkColor = value134;
      const value135 = dependencies[1];
      const imported57 = metroRequire(value135);
      const get_normalizeColor43 = imported57.normalizeColor;
      const value136 = get_normalizeColor43("#000000");
      value128.checkedTextColor = value136;
      value34.taskList = value128;
      const value137 = {color: null, particles: null, solid: null};
      const value138 = dependencies[1];
      const imported58 = metroRequire(value138);
      const get_normalizeColor44 = imported58.normalizeColor;
      const value139 = get_normalizeColor44("#374151");
      value137.color = value139;
      const value140 = {density: 8, speed: 20};
      value137.particles = value140;
      const value141 = {borderRadius: 4};
      value137.solid = value141;
      value34.spoiler = value137;
      const value142 = {fontScale: 0.65, baselineOffsetScale: 0.35};
      value34.superscript = value142;
      const value143 = {fontScale: 0.65, baselineOffsetScale: 0.2};
      value34.subscript = value143;
      const value144 = {color: null, backgroundColor: null};
      value144.color = value4;
      const value145 = dependencies[1];
      const imported59 = metroRequire(value145);
      const get_normalizeColor45 = imported59.normalizeColor;
      const value146 = get_normalizeColor45("#FEF08A");
      value144.backgroundColor = value146;
      value34.highlight = value144;
      const value147 = Reflect.apply(get_freeze, global_Object2, [value34]);
      scope[5] = value147;
      const global_WeakMap = H.globalValue("WeakMap");
      const value148 = Reflect.construct(global_WeakMap, []);
      const value149 = H.isObject(value148) ? value148 : void 0;
      scope[6] = value149;
      const value150 = [];
      scope[7] = value150;
      scope[8] = 8;
      const global_Object3 = H.globalValue("Object");
      const get_keys = global_Object3.keys;
      const value151 = Reflect.apply(get_keys, global_Object3, [value147]);
      scope[9] = value151;
      exports.normalizeMarkdownStyle = make14459(scope);
      return void 0;
    }, env);
  }

  // F14459 · normalizeMarkdownStyle
  function make14459(env) {
    return H.capture(function normalizeMarkdownStyle(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r14 = H.scope(env);
            r11 = arg1;
            r14[0] = r11;
            if (!r11) { block = 805; continue; }
            r7 = globalThis;
            r8 = H.globalValue("Object");
            r6 = r8.keys;
            r6 = Reflect.apply(r6, r8, [r11]);
            r6 = r6.length;
            r1 = 0;
            if (r6 === r1) { block = 805; continue; }
            r10 = r5[6];
            r6 = r10.get;
            r6 = Reflect.apply(r6, r10, [r11]);
            if (r6) { block = 803; continue; }
            r9 = r5[7];
            r12 = r9.findIndex;
            r8 = make25205(r14);
            r8 = Reflect.apply(r12, r9, [r8]);
            r0 = -1;
            if (!(r8 === r0)) { block = 748; continue; }
            r13 = {};
            r14[1] = r13;
            r16 = H.globalValue("Object");
            r15 = r16.keys;
            r12 = r5[5];
            r16 = Reflect.apply(r15, r16, [r12]);
            r15 = r16.forEach;
            r12 = make25206(r14);
            r12 = Reflect.apply(r15, r16, [r12]);
            r15 = r5[0];
            r12 = r5[1];
            r16 = r12[1];
            r2 = void 0;
            r16 = Reflect.apply(r15, r2, [r16]);
            r17 = r16.normalizeColor;
            r16 = "transparent";
            r16 = Reflect.apply(r17, r2, [r16]);
            r14[2] = r16;
            r16 = r13.link;
            r14[3] = r16;
            r16 = r12[4];
            r16 = Reflect.apply(r15, r2, [r16]);
            r17 = r16.normalizeLinkVariantEntries;
            r16 = r11.linkVariants;
            r17 = Reflect.apply(r17, r2, [r16]);
            r16 = r17.map;
            r14 = make25207(r14);
            r14 = Reflect.apply(r16, r17, [r14]);
            r13.linkVariants = r14;
            r16 = r11.taskList;
            r3 = null;
            r4 = r16 == r3;
            r14 = void 0;
            if (r4) { block = 263; continue; }
            r14 = r16.checkboxSize;
          case 263:
            if (!(r14 === r2)) { block = 320; continue; }
            r14 = r13.list;
            r18 = r14.fontSize;
            r16 = r13.taskList;
            r17 = H.globalValue("Math");
            r14 = r17.round;
            r0 = 0.9;
            r0 = r18 * r0;
            r14 = Reflect.apply(r14, r17, [r0]);
            r16.checkboxSize = r14;
          case 320:
            r14 = r13.image;
            r16 = r14.resizeMode;
            if (r16) { block = 371; continue; }
            r16 = r14.maxHeight;
            if (r16 > r1) { block = 355; continue; }
            r14 = r14.aspectRatio;
            if (!(r14 > r1)) { block = 371; continue; }
          case 355:
            r16 = r13.image;
            r14 = "cover";
            r16.resizeMode = r14;
          case 371:
            r16 = r11.highlight;
            r4 = r16 == r3;
            r14 = void 0;
            if (r4) { block = 391; continue; }
            r14 = r16.color;
          case 391:
            if (r14) { block = 417; continue; }
            r14 = r13.paragraph;
            r16 = r14.color;
            r14 = r13.highlight;
            r14.color = r16;
          case 417:
            r14 = r13.blockquote;
            r12 = r12[3];
            r12 = Reflect.apply(r15, r2, [r12]);
            r15 = r12.resolveAdmonitionColors;
            r16 = r11.blockquote;
            r4 = r16 == r3;
            r12 = void 0;
            if (r4) { block = 459; continue; }
            r12 = r16.admonitions;
          case 459:
            r12 = Reflect.apply(r15, r2, [r12]);
            r14.admonitions = r12;
            r14 = r13.codeBlock;
            r12 = r11.codeBlock;
            r4 = r12 == r3;
            r18 = void 0;
            if (r4) { block = 497; continue; }
            r18 = r12.syntaxColors;
          case 497:
            r12 = {};
            r16 = r5[2];
            r17 = H.keys(r16); r0 = 0; r1 = r17 && r17.length;
            if (r17 === void 0) { block = 656; continue; }
          case 514:
            r15 = r17[r0++];
            if (r15 === void 0) { block = 656; continue; }
            r20 = r15;
            r19 = r5[4];
            r19 = r19[r20];
            if (!(r19 == r3)) { block = 544; continue; }
            r19 = r20;
          case 544:
            r4 = r18 == r3;
            r21 = void 0;
            if (r4) { block = 557; continue; }
            r21 = r18[r19];
          case 557:
            if (typeof r21 === "string") { block = 607; continue; }
            r22 = r5[3];
            r19 = r22.has;
            r19 = Reflect.apply(r19, r22, [r20]);
            if (r19) { block = 596; continue; }
            r19 = r5[2];
            r19 = r19[r20];
            r12[r20] = r19;
            block = 514; continue;
          case 596:
            r19 = r14.color;
            r12[r20] = r19;
            block = 514; continue;
          case 607:
            r22 = r5[0];
            r19 = r5[1];
            r19 = r19[1];
            r19 = Reflect.apply(r22, r2, [r19]);
            r19 = r19.normalizeColor;
            r19 = Reflect.apply(r19, r2, [r21]);
            if (!(r19 == r3)) { block = 647; continue; }
            r21 = r5[2];
            r19 = r21[r20];
          case 647:
            r12[r20] = r19;
            block = 514; continue;
          case 656:
            r14.syntaxColors = r12;
            r12 = H.globalValue("Object");
            r7 = r12.freeze;
            r7 = Reflect.apply(r7, r12, [r13]);
            r13 = r5[6];
            r12 = r13.set;
            r12 = Reflect.apply(r12, r13, [r11, r7]);
            r13 = r5[7];
            r14 = r13.unshift;
            r12 = {style: null, result: null};
            r12.style = r11;
            r12.result = r7;
            r12 = Reflect.apply(r14, r13, [r12]);
            r12 = r13.length;
            r3 = r5[8];
            if (!(r12 > r3)) { block = 746; continue; }
            r12 = r13.pop;
            r12 = Reflect.apply(r12, r13, []);
          case 746:
            return r7;
          case 748:
            r7 = r9.splice;
            r1 = 1;
            r7 = Reflect.apply(r7, r9, [r8, r1]);
            r7 = r7[0];
            r8 = r9.unshift;
            r8 = Reflect.apply(r8, r9, [r7]);
            r9 = r10.set;
            r8 = r7.result;
            r8 = Reflect.apply(r9, r10, [r11, r8]);
            r7 = r7.result;
            return r7;
          case 803:
            return r6;
          case 805:
            r5 = r5[5];
            return r5;
        }
      }
    }, env);
  }

  // F25205
  function make25205(env) {
    return H.capture(function fn25205(arg1) {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_isStyleEqual = value4.isStyleEqual;
      const get_style = arg1.style;
      const value5 = env[0];
      const value6 = get_p[9];
      return get_isStyleEqual(get_style, value5, value6);
    }, env);
  }

  // F25206
  function make25206(env) {
    return H.capture(function fn25206(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r1 = globalThis;
      r6 = H.globalValue("Array");
      r5 = r6.isArray;
      r4 = env.p;
      r1 = r4[5];
      r2 = r1[r3];
      r2 = Reflect.apply(r5, r6, [r2]);
      if (!(r2)) {
        r2 = env;
        r5 = r2[0];
        r5 = r5[r3];
        r2 = r2[1];
        r6 = r4[0];
        r4 = r4[1];
        r4 = r4[1];
        r0 = void 0;
        r4 = Reflect.apply(r6, r0, [r4]);
        r4 = r4.mergeSubStyle;
        r1 = r1[r3];
        r1 = Reflect.apply(r4, r0, [r1, r5]);
        r2[r3] = r1;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25207
  function make25207(env) {
    return H.capture(function fn25207(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      r6 = arg1;
      r3 = H.begin(r6);
      r4 = r6;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r4 = r3;
      r0 = void 0;
      r1 = r4 === r0;
      r4 = void 0;
      if (!(r1)) {
        r4 = r5;
      }
      r5 = void 0;
      if (!(r1)) {
        step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
        r7 = r3;
        r2 = r7 === r0;
        r5 = void 0;
        r1 = r2;
        if (!(r2)) {
          r5 = r6;
          r1 = r2;
        }
      }
      if (!(r1)) {
        H.close(r3, false);
      }
      r6 = env;
      r3 = env.p;
      r8 = r3[0];
      r7 = r3[1];
      r3 = r7[4];
      r3 = Reflect.apply(r8, r0, [r3]);
      r3 = r3.normalizeLinkPillStyle;
      r9 = Reflect.apply(r3, r0, [r5]);
      r3 = {pattern: null, pill: null, fontFamily: null, color: null, underline: null, backgroundColor: null};
      r3.pattern = r4;
      r4 = {};
      r13 = r4;
      r12 = r9;
      r10 = H.spread(r13, r12);
      r10 = r7[1];
      r10 = Reflect.apply(r8, r0, [r10]);
      r11 = r10.normalizeColor;
      r10 = r9.iconTintColor;
      r10 = Reflect.apply(r11, r0, [r10]);
      H.own(r4, "iconTintColor", r10);
      r10 = r7[1];
      r10 = Reflect.apply(r8, r0, [r10]);
      r10 = r10.normalizeColor;
      r9 = r9.borderColor;
      r9 = Reflect.apply(r10, r0, [r9]);
      r1 = null;
      if (!(!(r9 == r1))) {
        r9 = r6[2];
      }
      H.own(r4, "borderColor", r9);
      r3.pill = r4;
      r4 = r5.fontFamily;
      if (!(!(r4 == r1))) {
        r9 = r6[3];
        r4 = r9.fontFamily;
      }
      r3.fontFamily = r4;
      r9 = r5.color;
      r4 = null;
      if (r9) {
        r9 = r7[1];
        r9 = Reflect.apply(r8, r0, [r9]);
        r10 = r9.normalizeColor;
        r9 = r5.color;
        r4 = Reflect.apply(r10, r0, [r9]);
      }
      if (!(!(r4 == r1))) {
        r9 = r6[3];
        r4 = r9.color;
      }
      r3.color = r4;
      r4 = r5.underline;
      if (!(!(r4 == r1))) {
        r9 = r6[3];
        r4 = r9.underline;
      }
      r3.underline = r4;
      r4 = r5.backgroundColor;
      if (!(r4)) {
        r4 = r6[2];
      } else {
        r7 = r7[1];
        r7 = Reflect.apply(r8, r0, [r7]);
        r7 = r7.normalizeColor;
        r5 = r5.backgroundColor;
        r5 = Reflect.apply(r7, r0, [r5]);
        if (!(!(r5 == r1))) {
          r5 = r6[2];
        }
        r4 = r5;
      }
      r3.backgroundColor = r4;
      return r3;
    }, env);
  }

  return make2056(void 0);
};
