// Metro 1962 · MathGraphic
module.exports = function(H) {
  // F1963
  function make1963(env) {
    return H.capture(function module1962(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make13747(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MathBlock = void 0;
      exports.MathInline = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[2] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[3] = value8;
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[4] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[5] = imported8;
      const get_08 = 1.08;
      scope[6] = get_08;
      const get_26 = 1.26;
      scope[7] = get_26;
      const get_default4 = value4.default;
      const get_memo = get_default4.memo;
      const fn_MathBlockMemo = make13748(scope);
      const value13 = Reflect.apply(get_memo, get_default4, [fn_MathBlockMemo]);
      exports.MathBlock = value13;
      const get_default5 = value4.default;
      const get_memo2 = get_default5.memo;
      const fn_MathInlineMemo = make13749(scope);
      const value14 = Reflect.apply(get_memo2, get_default5, [fn_MathInlineMemo]);
      exports.MathInline = value14;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value15 = {mathBlock: null, mathBlockScroll: null, mathBlockScrollContent: null};
      const value16 = {fontFamily: null, fontStyle: "italic", fontSize: 13, lineHeight: 22, paddingVertical: 8, paddingHorizontal: 4, marginTop: 4};
      const value17 = dependencies[10];
      const imported9 = metroRequire(value17);
      const get_CODE_FONT_FAMILY = imported9.CODE_FONT_FAMILY;
      value16.fontFamily = get_CODE_FONT_FAMILY;
      value15.mathBlock = value16;
      const value18 = {marginTop: 4, marginBottom: 4};
      value15.mathBlockScroll = value18;
      const value19 = {flexGrow: 1, justifyContent: "center", paddingVertical: 8, paddingHorizontal: 4};
      value15.mathBlockScrollContent = value19;
      const value20 = Reflect.apply(get_create, get_StyleSheet, [value15]);
      scope[9] = value20;
      return void 0;
    }, env);
  }

  // F13747 · MathGraphic
  function make13747(env) {
    return H.capture(function MathGraphic(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r5 = arg1;
            r8 = r3[0];
            r7 = r3[1];
            r4 = r7[7];
            r1 = void 0;
            r4 = Reflect.apply(r8, r1, [r4]);
            r4 = r4.c;
            r0 = 17;
            r4 = Reflect.apply(r4, r1, [r0]);
            r6 = r5.shape;
            r9 = r5.scale;
            r12 = r5.color;
            r2[0] = r12;
            r5 = r5.tex;
            r2[1] = r5;
            r7 = r7[13];
            r7 = Reflect.apply(r8, r1, [r7]);
            r7 = r7.useT;
            r10 = Reflect.apply(r7, r1, []);
            r2[2] = r10;
            r7 = r4[0];
            if (!(r7 === r10)) { block = 116; continue; }
            r7 = r4[1];
            if (!(r7 === r5)) { block = 116; continue; }
            r7 = r4[2];
            block = 144; continue;
          case 116:
            r8 = make24605(r2);
            r0 = 0;
            r4[r0] = r10;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r8;
            r7 = r8;
          case 144:
            r8 = r6.width;
            r11 = r8 * r9;
            r8 = r6.height;
            r10 = r8 * r9;
            r15 = r6.vbw;
            r14 = r6.vbh;
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r13 = r8.concat;
            r9 = " ";
            r8 = "0 0 ";
            r9 = Reflect.apply(r13, r8, [r15, r9, r14]);
            r8 = r4[3];
            if (!(r8 === r12)) { block = 231; continue; }
            r13 = r4[4];
            r8 = r6.items;
            if (!(r13 === r8)) { block = 231; continue; }
            r8 = r4[5];
            block = 311; continue;
          case 231:
            r13 = r4[6];
            if (!(r13 === r12)) { block = 245; continue; }
            r14 = r4[7];
            block = 267; continue;
          case 245:
            r2 = make24606(r2);
            r0 = 6;
            r4[r0] = r12;
            r0 = 7;
            r4[r0] = r2;
            r14 = r2;
          case 267:
            r13 = r6.items;
            r2 = r13.map;
            r2 = Reflect.apply(r2, r13, [r14]);
            r0 = 3;
            r4[r0] = r12;
            r6 = r6.items;
            r0 = 4;
            r4[r0] = r6;
            r0 = 5;
            r4[r0] = r2;
            r8 = r2;
          case 311:
            r2 = r4[8];
            if (!(r2 === r11)) { block = 349; continue; }
            r2 = r4[9];
            if (!(r2 === r10)) { block = 349; continue; }
            r2 = r4[10];
            if (!(r2 === r9)) { block = 349; continue; }
            r2 = r4[11];
            if (!(r2 === r8)) { block = 349; continue; }
            r6 = r4[12];
            block = 437; continue;
          case 349:
            r2 = r3[5];
            r13 = r2.jsx;
            r2 = r3[3];
            r12 = r2.default;
            r2 = {width: null, height: null, viewBox: null, children: null};
            r2.width = r11;
            r2.height = r10;
            r2.viewBox = r9;
            r2.children = r8;
            r2 = Reflect.apply(r13, r1, [r12, r2]);
            r0 = 8;
            r4[r0] = r11;
            r0 = 9;
            r4[r0] = r10;
            r0 = 10;
            r4[r0] = r9;
            r0 = 11;
            r4[r0] = r8;
            r0 = 12;
            r4[r0] = r2;
            r6 = r2;
          case 437:
            r2 = r4[13];
            if (!(r2 === r7)) { block = 467; continue; }
            r2 = r4[14];
            if (!(r2 === r6)) { block = 467; continue; }
            r2 = r4[15];
            if (!(r2 === r5)) { block = 467; continue; }
            r2 = r4[16];
            block = 544; continue;
          case 467:
            r8 = r3[5];
            r9 = r8.jsx;
            r3 = r3[2];
            r8 = r3.Pressable;
            r3 = {onLongPress: null, delayLongPress: 400, accessibilityLabel: null, children: null};
            r3.onLongPress = r7;
            r3.accessibilityLabel = r5;
            r3.children = r6;
            r3 = Reflect.apply(r9, r1, [r8, r3]);
            r0 = 13;
            r4[r0] = r7;
            r0 = 14;
            r4[r0] = r6;
            r0 = 15;
            r4[r0] = r5;
            r0 = 16;
            r4[r0] = r3;
            r2 = r3;
          case 544:
            return r2;
        }
      }
    }, env);
  }

  // F13748 · MathBlockMemo
  function make13748(env) {
    return H.capture(function MathBlockMemo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = env;
            r3 = arg1;
            r8 = r9[0];
            r4 = r9[1];
            r5 = r4[7];
            r1 = void 0;
            r5 = Reflect.apply(r8, r1, [r5]);
            r5 = r5.c;
            r0 = 14;
            r5 = Reflect.apply(r5, r1, [r0]);
            r10 = r3.tex;
            r6 = r3.fontSize;
            r13 = r3.color;
            r16 = r3.selectionColor;
            r3 = r4[8];
            r3 = Reflect.apply(r8, r1, [r3]);
            r3 = r3.useMathShape;
            r2 = true;
            r11 = Reflect.apply(r3, r1, [r10, r2]);
            r3 = r4[9];
            r3 = Reflect.apply(r8, r1, [r3]);
            r3 = r3.useTextScale;
            r3 = Reflect.apply(r3, r1, []);
            r7 = r4[10];
            r7 = Reflect.apply(r8, r1, [r7]);
            r7 = r7.useMarkdownHorizontalScrollGesture;
            r7 = Reflect.apply(r7, r1, []);
            if (r11) { block = 298; continue; }
            r12 = r5[0];
            if (!(r12 === r13)) { block = 141; continue; }
            r15 = r5[1];
            block = 189; continue;
          case 141:
            r12 = r9[9];
            r14 = r12.mathBlock;
            r12 = [];
            r12[0] = r14;
            r14 = {color: null};
            r14.color = r13;
            r12[1] = r14;
            r0 = 0;
            r5[r0] = r13;
            r0 = 1;
            r5[r0] = r12;
            r15 = r12;
          case 189:
            r12 = r5[2];
            if (!(r12 === r16)) { block = 219; continue; }
            r12 = r5[3];
            if (!(r12 === r15)) { block = 219; continue; }
            r12 = r5[4];
            if (!(r12 === r10)) { block = 219; continue; }
            r12 = r5[5];
            block = 296; continue;
          case 219:
            r14 = r9[5];
            r18 = r14.jsx;
            r14 = r9[4];
            r17 = r14.default;
            r14 = {selectable: true, selectionColor: null, style: null, children: null};
            r14.selectionColor = r16;
            r14.style = r15;
            r14.children = r10;
            r14 = Reflect.apply(r18, r1, [r17, r14]);
            r0 = 2;
            r5[r0] = r16;
            r0 = 3;
            r5[r0] = r15;
            r0 = 4;
            r5[r0] = r10;
            r0 = 5;
            r5[r0] = r14;
            r12 = r14;
          case 296:
            return r12;
          case 298:
            r6 = r6 * r3;
            r3 = r4[11];
            r3 = Reflect.apply(r8, r1, [r3]);
            r3 = r3.MATH_BASE_FONT;
            r12 = r6 / r3;
            r3 = r5[6];
            if (!(r3 === r13)) { block = 362; continue; }
            r3 = r5[7];
            if (!(r3 === r12)) { block = 362; continue; }
            r3 = r5[8];
            if (!(r3 === r11)) { block = 362; continue; }
            r3 = r5[9];
            if (!(r3 === r10)) { block = 362; continue; }
            r6 = r5[10];
            block = 504; continue;
          case 362:
            r16 = r9[5];
            r15 = r16.jsx;
            r3 = r9[2];
            r14 = r3.ScrollView;
            r3 = {horizontal: true, showsHorizontalScrollIndicator: false, showsVerticalScrollIndicator: false, style: null, contentContainerStyle: null, children: null};
            r17 = r9[9];
            r18 = r17.mathBlockScroll;
            r3.style = r18;
            r17 = r17.mathBlockScrollContent;
            r3.contentContainerStyle = r17;
            r18 = r16.jsx;
            r17 = r9[8];
            r16 = {shape: null, scale: null, color: null, tex: null};
            r16.shape = r11;
            r16.scale = r12;
            r16.color = r13;
            r16.tex = r10;
            r16 = Reflect.apply(r18, r1, [r17, r16]);
            r3.children = r16;
            r3 = Reflect.apply(r15, r1, [r14, r3]);
            r0 = 6;
            r5[r0] = r13;
            r0 = 7;
            r5[r0] = r12;
            r0 = 8;
            r5[r0] = r11;
            r0 = 9;
            r5[r0] = r10;
            r0 = 10;
            r5[r0] = r3;
            r6 = r3;
          case 504:
            r3 = r5[11];
            if (!(r3 === r7)) { block = 526; continue; }
            r3 = r5[12];
            if (!(r3 === r6)) { block = 526; continue; }
            r3 = r5[13];
            block = 594; continue;
          case 526:
            r9 = r9[5];
            r9 = r9.jsx;
            r4 = r4[12];
            r4 = Reflect.apply(r8, r1, [r4]);
            r8 = r4.GestureDetector;
            r4 = {gesture: null, children: null};
            r4.gesture = r7;
            r4.children = r6;
            r4 = Reflect.apply(r9, r1, [r8, r4]);
            r0 = 11;
            r5[r0] = r7;
            r0 = 12;
            r5[r0] = r6;
            r0 = 13;
            r5[r0] = r4;
            r3 = r4;
          case 594:
            return r3;
        }
      }
    }, env);
  }

  // F13749 · MathInlineMemo
  function make13749(env) {
    return H.capture(function MathInlineMemo(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r6 = arg1;
            r16 = r7[0];
            r14 = r7[1];
            r8 = r14[7];
            r4 = void 0;
            r8 = Reflect.apply(r16, r4, [r8]);
            r8 = r8.c;
            r0 = 15;
            r8 = Reflect.apply(r8, r4, [r0]);
            r11 = r6.tex;
            r9 = r6.fontSize;
            r13 = r6.color;
            r10 = r6.baseline;
            r6 = r14[8];
            r6 = Reflect.apply(r16, r4, [r6]);
            r6 = r6.useMathShape;
            r5 = false;
            r12 = Reflect.apply(r6, r4, [r11, r5]);
            r6 = r14[9];
            r6 = Reflect.apply(r16, r4, [r6]);
            r6 = r6.useTextScale;
            r6 = Reflect.apply(r6, r4, []);
            if (r12) { block = 261; continue; }
            r15 = r8[0];
            if (!(r15 === r13)) { block = 122; continue; }
            r18 = r8[1];
            block = 175; continue;
          case 122:
            r15 = r14[10];
            r15 = Reflect.apply(r16, r4, [r15]);
            r17 = r15.mathInlineStyle;
            r15 = [];
            r15[0] = r17;
            r17 = {color: null};
            r17.color = r13;
            r15[1] = r17;
            r0 = 0;
            r8[r0] = r13;
            r0 = 1;
            r8[r0] = r15;
            r18 = r15;
          case 175:
            r15 = r8[2];
            if (!(r15 === r18)) { block = 197; continue; }
            r15 = r8[3];
            if (!(r15 === r11)) { block = 197; continue; }
            r15 = r8[4];
            block = 259; continue;
          case 197:
            r17 = r7[5];
            r20 = r17.jsx;
            r17 = r7[4];
            r19 = r17.default;
            r17 = {style: null, children: null};
            r17.style = r18;
            r17.children = r11;
            r17 = Reflect.apply(r20, r4, [r19, r17]);
            r0 = 2;
            r8[r0] = r18;
            r0 = 3;
            r8[r0] = r11;
            r0 = 4;
            r8[r0] = r17;
            r15 = r17;
          case 259:
            return r15;
          case 261:
            r15 = r9 * r6;
            r14 = r14[11];
            r14 = Reflect.apply(r16, r4, [r14]);
            r14 = r14.MATH_BASE_FONT;
            r14 = r15 / r14;
            r5 = r7[6];
            r2 = r14 * r5;
            r5 = null;
            if (!(r10 == r5)) { block = 310; continue; }
            r6 = r9 * r6;
            r5 = r7[7];
            r10 = r6 * r5;
          case 310:
            r6 = globalThis;
            r9 = H.globalValue("Math");
            r6 = r9.round;
            r14 = r12.height;
            r1 = r14 * r2;
            r14 = r12.depth;
            r0 = r14 * r2;
            r0 = r1 - r0;
            r1 = r10 - r0;
            r0 = 10;
            r1 = r1 * r0;
            r6 = Reflect.apply(r6, r9, [r1]);
            r3 = r6 / r0;
            r6 = r8[5];
            if (!(r6 === r3)) { block = 380; continue; }
            r10 = r8[6];
            block = 407; continue;
          case 380:
            r6 = {marginTop: null};
            r6.marginTop = r3;
            r1 = 5;
            r8[r1] = r3;
            r1 = 6;
            r8[r1] = r6;
            r10 = r6;
          case 407:
            r6 = r8[7];
            if (!(r6 === r13)) { block = 445; continue; }
            r6 = r8[8];
            if (!(r6 === r2)) { block = 445; continue; }
            r6 = r8[9];
            if (!(r6 === r12)) { block = 445; continue; }
            r6 = r8[10];
            if (!(r6 === r11)) { block = 445; continue; }
            r9 = r8[11];
            block = 525; continue;
          case 445:
            r6 = r7[5];
            r15 = r6.jsx;
            r14 = r7[8];
            r6 = {shape: null, scale: null, color: null, tex: null};
            r6.shape = r12;
            r6.scale = r2;
            r6.color = r13;
            r6.tex = r11;
            r6 = Reflect.apply(r15, r4, [r14, r6]);
            r1 = 7;
            r8[r1] = r13;
            r1 = 8;
            r8[r1] = r2;
            r1 = 9;
            r8[r1] = r12;
            r8[r0] = r11;
            r0 = 11;
            r8[r0] = r6;
            r9 = r6;
          case 525:
            r6 = r8[12];
            if (!(r6 === r10)) { block = 547; continue; }
            r6 = r8[13];
            if (!(r6 === r9)) { block = 547; continue; }
            r6 = r8[14];
            block = 609; continue;
          case 547:
            r11 = r7[5];
            r12 = r11.jsx;
            r7 = r7[2];
            r11 = r7.View;
            r7 = {style: null, children: null};
            r7.style = r10;
            r7.children = r9;
            r7 = Reflect.apply(r12, r4, [r11, r7]);
            r0 = 12;
            r8[r0] = r10;
            r0 = 13;
            r8[r0] = r9;
            r0 = 14;
            r8[r0] = r7;
            r6 = r7;
          case 609:
            return r6;
        }
      }
    }, env);
  }

  // F24605 · t1
  function make24605(env) {
    return H.capture(function t1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 85;
              r3 = env;
              r0 = env.p;
              r1 = r0[2];
              r4 = r1.Clipboard;
              r2 = r4.setString;
              r1 = r3[1];
              r1 = Reflect.apply(r2, r4, [r1]);
              r1 = r0[0];
              r0 = r0[1];
              r0 = r0[14];
              r2 = void 0;
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r0.showToast;
              r0 = {text: null};
              r4 = r3[2];
              r3 = "common.copied";
              r3 = Reflect.apply(r4, r2, [r3]);
              r0.text = r3;
              r0 = Reflect.apply(r1, r2, [r0]);
              block = 87; continue;
            case 85:
              handler = -1;
              r0 = caught;
            case 87:
              handler = -1;
              r0 = void 0;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F24606 · _t5
  function make24606(env) {
    return H.capture(function _t5(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = env;
      r8 = arg1;
      r5 = arg2;
      r3 = r8.startsWith;
      r2 = "S:";
      r2 = Reflect.apply(r3, r8, [r2]);
      r3 = env.p;
      r4 = r3[5];
      r4 = r4.jsx;
      r3 = r3[3];
      r3 = r3.Path;
      if (!(r2)) {
        r2 = {d: null, fill: null};
        r2.d = r8;
        r7 = r6[0];
        r2.fill = r7;
        r1 = void 0;
        r2 = Reflect.apply(r4, r1, [r3, r2, r5]);
        return r2;
      }
      r2 = {d: null, fill: "none", stroke: null, strokeWidth: 1, vectorEffect: "non-scaling-stroke"};
      r7 = r8.slice;
      r0 = 2;
      r7 = Reflect.apply(r7, r8, [r0]);
      r2.d = r7;
      r6 = r6[0];
      r2.stroke = r6;
      r1 = void 0;
      r2 = Reflect.apply(r4, r1, [r3, r2, r5]);
      return r2;
    }, env);
  }

  return make1963(void 0);
};
