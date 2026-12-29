// Metro 1025 · extractText
module.exports = function(H) {
  // F1026
  function make1026(env) {
    return H.capture(function module1025(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_extractFont = make7919(scope);
      scope[10] = fn_extractFont;
      scope[12] = make7921(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make7922(scope);
      exports.extractFont = fn_extractFont;
      exports.setTSpan = make7920(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const value9 = new RegExp("^\\s*((?:(?:normal|bold|italic)\\s+)*)(?:(\\d+(?:\\.\\d+)?(?:%|px|em|pt|pc|mm|cm|in]))*(?:\\s*\\/.*?)?\\s+)?\\s*\"?([^\"]*)", "i");
      scope[5] = value9;
      const value10 = new RegExp("^[\\s\"']*", "");
      scope[6] = value10;
      const value11 = new RegExp("[\\s\"']*$", "");
      scope[7] = value11;
      const value12 = new RegExp("\\s*,\\s*", "g");
      scope[8] = value12;
      const value13 = {};
      scope[9] = value13;
      return void 0;
    }, env);
  }

  // F7919 · extractFont
  function make7919(env) {
    return H.capture(function extractFont(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r2 = arg1;
            r19 = r2.fontStyle;
            r17 = r2.fontVariant;
            r16 = r2.fontWeight;
            r15 = r2.fontStretch;
            r8 = r2.fontSize;
            r18 = r2.fontFamily;
            r14 = r2.textAnchor;
            r13 = r2.textDecoration;
            r12 = r2.letterSpacing;
            r11 = r2.wordSpacing;
            r10 = r2.kerning;
            r7 = r2.fontFeatureSettings;
            r5 = r2.fontVariantLigatures;
            r4 = r2.fontVariationSettings;
            r6 = r2.font;
            r3 = r9[0];
            r2 = r9[1];
            r2 = r2[5];
            r1 = void 0;
            r2 = Reflect.apply(r3, r1, [r2]);
            r3 = r2.pickNotNil;
            r2 = {fontStyle: null, fontVariant: null, fontWeight: null, fontStretch: null, fontSize: null, fontFamily: null, textAnchor: null, textDecoration: null, letterSpacing: null, wordSpacing: null, kerning: null, fontFeatureSettings: null, fontVariantLigatures: null, fontVariationSettings: null};
            r2.fontStyle = r19;
            r2.fontVariant = r17;
            r2.fontWeight = r16;
            r2.fontStretch = r15;
            r2.fontSize = r8;
            r8 = null;
            r15 = null;
            if (!r18) { block = 208; continue; }
            r17 = r18.split;
            r16 = r9[8];
            r16 = Reflect.apply(r17, r18, [r16]);
            r18 = r16[0];
            r17 = r18.replace;
            r16 = r9[6];
            r19 = "";
            r18 = Reflect.apply(r17, r18, [r16, r19]);
            r17 = r18.replace;
            r16 = r9[7];
            r15 = Reflect.apply(r17, r18, [r16, r19]);
          case 208:
            r2.fontFamily = r15;
            r2.textAnchor = r14;
            r2.textDecoration = r13;
            r2.letterSpacing = r12;
            r2.wordSpacing = r11;
            r2.kerning = r10;
            r2.fontFeatureSettings = r7;
            r2.fontVariantLigatures = r5;
            r2.fontVariationSettings = r4;
            r3 = Reflect.apply(r3, r1, [r2]);
            r4 = r6;
            if (!(typeof r4 === "string")) { block = 530; continue; }
            r2 = globalThis;
            r2 = H.globalValue("Object");
            r2 = r2.prototype;
            r7 = r2.hasOwnProperty;
            r2 = r7.call;
            r5 = r9[9];
            if (r2 === Function.prototype.call) { block = 300; continue; }
            r2 = Reflect.apply(r2, r7, [r5, r6]);
            block = 305; continue;
          case 300:
            r2 = Reflect.apply(r7, r5, [r6]);
          case 305:
            if (r2) { block = 523; continue; }
            r7 = r9[5];
            r2 = r7.exec;
            r10 = Reflect.apply(r2, r7, [r6]);
            if (r10) { block = 339; continue; }
            r5[r6] = r8;
            r2 = null;
            block = 527; continue;
          case 339:
            r12 = new RegExp("bold", "");
            r11 = r12.exec;
            r7 = r10[1];
            r14 = Reflect.apply(r11, r12, [r7]);
            r12 = new RegExp("italic", "");
            r11 = r12.exec;
            r7 = r10[1];
            r12 = Reflect.apply(r11, r12, [r7]);
            r11 = r10[2];
            if (r11) { block = 405; continue; }
            r11 = 12;
          case 405:
            r7 = {fontSize: null, fontWeight: null, fontStyle: null, fontFamily: null};
            r7.fontSize = r11;
            r11 = "normal";
            r13 = r11;
            if (!r14) { block = 433; continue; }
            r13 = "bold";
          case 433:
            r7.fontWeight = r13;
            if (!r12) { block = 444; continue; }
            r11 = "italic";
          case 444:
            r7.fontStyle = r11;
            r12 = r10[3];
            r8 = null;
            if (!r12) { block = 509; continue; }
            r11 = r12.split;
            r10 = r9[8];
            r10 = Reflect.apply(r11, r12, [r10]);
            r13 = r10[0];
            r11 = r13.replace;
            r10 = r9[6];
            r12 = "";
            r11 = Reflect.apply(r11, r13, [r10, r12]);
            r10 = r11.replace;
            r9 = r9[7];
            r8 = Reflect.apply(r10, r11, [r9, r12]);
          case 509:
            r7.fontFamily = r8;
            r5[r6] = r7;
            r2 = r5[r6];
            block = 527; continue;
          case 523:
            r2 = r5[r6];
          case 527:
            r4 = r2;
          case 530:
            r2 = {};
            r21 = r2;
            r20 = r4;
            r4 = H.spread(r21, r20);
            r21 = r2;
            r20 = r3;
            r3 = H.spread(r21, r20);
            return r2;
        }
      }
    }, env);
  }

  // F7920 · setTSpan
  function make7920(env) {
    return H.capture(function setTSpan(arg1) {
      env[11] = arg1;
      return void 0;
    }, env);
  }

  // F7921 · getChild
  function make7921(env) {
    return H.capture(function getChild(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      if (!(typeof r5 === "string")) {
        if (!(typeof r5 === "number")) {
          return r5;
        }
      }
      r1 = env;
      r2 = r1[4];
      r3 = r2.jsx;
      r2 = r1[11];
      r1 = {children: null};
      r4 = globalThis;
      r4 = H.globalValue("String");
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r5]);
      r1.children = r4;
      r1 = Reflect.apply(r3, r0, [r2, r1]);
      return r1;
    }, env);
  }

  // F7922 · extractText
  function make7922(env) {
    return H.capture(function extractText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r10 = arg1;
            r9 = r10.x;
            r8 = r10.y;
            r7 = r10.dx;
            r6 = r10.dy;
            r4 = r10.rotate;
            r16 = r10.children;
            r13 = r10.inlineSize;
            r12 = r10.baselineShift;
            r11 = r10.verticalAlign;
            r5 = r10.alignmentBaseline;
            if (typeof r16 === "string") { block = 153; continue; }
            if (typeof r16 === "number") { block = 153; continue; }
            r2 = r3[2];
            r15 = r2.Children;
            r14 = r15.count;
            r14 = Reflect.apply(r14, r15, [r16]);
            r0 = 1;
            if (r14 > r0) { block = 130; continue; }
            r14 = globalThis;
            r15 = H.globalValue("Array");
            r14 = r15.isArray;
            r15 = Reflect.apply(r14, r15, [r16]);
            r14 = r16;
            if (!r15) { block = 151; continue; }
          case 130:
            r17 = r2.Children;
            r15 = r17.map;
            r2 = r3[12];
            r14 = Reflect.apply(r15, r17, [r16, r2]);
          case 151:
            block = 208; continue;
          case 153:
            r15 = arg2;
            r2 = null;
            if (!r15) { block = 205; continue; }
            r15 = r3[4];
            r18 = r15.jsx;
            r17 = r3[11];
            r15 = {children: null};
            r19 = globalThis;
            r19 = H.globalValue("String");
            r1 = void 0;
            r19 = Reflect.apply(r19, r1, [r16]);
            r15.children = r19;
            r2 = Reflect.apply(r18, r1, [r17, r15]);
          case 205:
            r14 = r2;
          case 208:
            r15 = null;
            if (!(r14 === r15)) { block = 229; continue; }
            r2 = globalThis;
            r2 = H.globalValue("String");
            r1 = void 0;
            r15 = Reflect.apply(r2, r1, [r16]);
          case 229:
            r2 = {content: null, children: null, inlineSize: null, baselineShift: null, verticalAlign: null, alignmentBaseline: null, font: null, x: null, y: null, dx: null, dy: null, rotate: null};
            r2.content = r15;
            r2.children = r14;
            r2.inlineSize = r13;
            r2.baselineShift = r12;
            r2.verticalAlign = r11;
            r2.alignmentBaseline = r5;
            r5 = r3[10];
            r1 = void 0;
            r5 = Reflect.apply(r5, r1, [r10]);
            r2.font = r5;
            r3 = r3[3];
            r5 = r3.default;
            r5 = Reflect.apply(r5, r1, [r9]);
            r2.x = r5;
            r5 = r3.default;
            r5 = Reflect.apply(r5, r1, [r8]);
            r2.y = r5;
            r5 = r3.default;
            r5 = Reflect.apply(r5, r1, [r7]);
            r2.dx = r5;
            r5 = r3.default;
            r5 = Reflect.apply(r5, r1, [r6]);
            r2.dy = r5;
            r3 = r3.default;
            r3 = Reflect.apply(r3, r1, [r4]);
            r2.rotate = r3;
            return r2;
        }
      }
    }, env);
  }

  return make1026(void 0);
};
