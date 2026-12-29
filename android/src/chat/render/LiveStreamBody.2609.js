// Metro 2609 · LiveStreamBody
module.exports = function(H) {
  // F2610
  function make2610(env) {
    return H.capture(function module2609(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LiveStreamBody = make17617(scope);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[4];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[6];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const get_default4 = value4.default;
      const get_memo = get_default4.memo;
      const fn_StreamTextBody = make17618(scope);
      const value13 = Reflect.apply(get_memo, get_default4, [fn_StreamTextBody]);
      scope[7] = value13;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value14 = {fenceTail: null};
      const value15 = {marginTop: 16};
      value14.fenceTail = value15;
      const value16 = Reflect.apply(get_create, get_StyleSheet, [value14]);
      scope[8] = value16;
      exports.default = value13;
      return void 0;
    }, env);
  }

  // F17617 · LiveStreamBody
  function make17617(env) {
    return H.capture(function LiveStreamBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r7 = arg1;
            r9 = r5[0];
            r4 = r5[1];
            r6 = r4[12];
            r1 = void 0;
            r6 = Reflect.apply(r9, r1, [r6]);
            r6 = r6.c;
            r0 = 10;
            r6 = Reflect.apply(r6, r1, [r0]);
            r10 = r7.sessionId;
            r8 = r7.fallback;
            r12 = r7.live;
            r7 = r7.revealed;
            r11 = true;
            if (r12 === r1) { block = 70; continue; }
            r11 = r12;
          case 70:
            r4 = r4[13];
            r4 = Reflect.apply(r9, r1, [r4]);
            r9 = r4.useStreamReveal;
            r12 = "";
            r4 = r12;
            if (!r11) { block = 107; continue; }
            r2 = null;
            if (!(r10 == r2)) { block = 104; continue; }
            r10 = r12;
          case 104:
            r4 = r10;
          case 107:
            r9 = Reflect.apply(r9, r1, [r4]);
            r2 = null;
            r3 = r9 == r2;
            r4 = void 0;
            if (r3) { block = 128; continue; }
            r4 = r9.text;
          case 128:
            if (!(r4 == r2)) { block = 135; continue; }
            r4 = r12;
          case 135:
            r3 = r7 == r2;
            r9 = void 0;
            if (r3) { block = 149; continue; }
            r9 = r7.pending;
          case 149:
            if (r9) { block = 356; continue; }
            r9 = r6[2];
            if (!(r9 === r8)) { block = 185; continue; }
            r9 = r6[3];
            if (!(r9 === r11)) { block = 185; continue; }
            r9 = r6[4];
            if (!(r9 === r4)) { block = 185; continue; }
            r10 = r6[5];
            block = 239; continue;
          case 185:
            r9 = r11;
            if (!r9) { block = 195; continue; }
            r9 = r4 !== r12;
          case 195:
            if (!r9) { block = 208; continue; }
            r12 = r8.startsWith;
            r9 = Reflect.apply(r12, r8, [r4]);
          case 208:
            r0 = 2;
            r6[r0] = r8;
            r0 = 3;
            r6[r0] = r11;
            r0 = 4;
            r6[r0] = r4;
            r0 = 5;
            r6[r0] = r9;
            r10 = r9;
          case 239:
            r9 = r8;
            if (!r10) { block = 248; continue; }
            r9 = r4;
          case 248:
            r2 = r7 != r2;
            r4 = r6[6];
            if (!(r4 === r10)) { block = 282; continue; }
            r4 = r6[7];
            if (!(r4 === r9)) { block = 282; continue; }
            r4 = r6[8];
            if (!(r4 === r2)) { block = 282; continue; }
            r4 = r6[9];
            block = 354; continue;
          case 282:
            r8 = r5[6];
            r12 = r8.jsx;
            r11 = r5[7];
            r8 = {text: null, streaming: null, keepSplit: null};
            r8.text = r9;
            r8.streaming = r10;
            r8.keepSplit = r2;
            r8 = Reflect.apply(r12, r1, [r11, r8]);
            r0 = 6;
            r6[r0] = r10;
            r0 = 7;
            r6[r0] = r9;
            r0 = 8;
            r6[r0] = r2;
            r0 = 9;
            r6[r0] = r8;
            r4 = r8;
          case 354:
            return r4;
          case 356:
            r8 = r6[0];
            r4 = r7.text;
            if (!(r8 === r4)) { block = 375; continue; }
            r4 = r6[1];
            block = 430; continue;
          case 375:
            r8 = r5[6];
            r9 = r8.jsx;
            r8 = r5[7];
            r5 = {text: null, keepSplit: true};
            r10 = r7.text;
            r5.text = r10;
            r5 = Reflect.apply(r9, r1, [r8, r5]);
            r7 = r7.text;
            r0 = 0;
            r6[r0] = r7;
            r0 = 1;
            r6[r0] = r5;
            r4 = r5;
          case 430:
            return r4;
        }
      }
    }, env);
  }

  // F17618 · StreamTextBody
  function make17618(env) {
    return H.capture(function StreamTextBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      r6 = H.scope(null);
      r4 = arg1;
      r9 = r4.text;
      r6[0] = r9;
      r5 = r4.caret;
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r5 = true;
      }
      r15 = r4.streaming;
      if (!(!(r15 === r1))) {
        r15 = true;
      }
      r14 = r4.keepSplit;
      if (!(!(r14 === r1))) {
        r14 = false;
      }
      r4 = env;
      r6[1] = r1;
      r6[2] = r1;
      r6[3] = r1;
      r6[4] = r1;
      r6[5] = r1;
      r6[6] = r1;
      r6[7] = r1;
      r6[8] = r1;
      r16 = r4[0];
      r8 = r4[1];
      r7 = r8[7];
      r7 = Reflect.apply(r16, r1, [r7]);
      r10 = r7.useActionTraceRegion;
      r7 = "stream-text";
      r7 = Reflect.apply(r10, r1, [r7]);
      r7 = r8[8];
      r7 = Reflect.apply(r16, r1, [r7]);
      r7 = r7.useTheme;
      r7 = Reflect.apply(r7, r1, []);
      r7 = r7.colors;
      r10 = r8[9];
      r10 = Reflect.apply(r16, r1, [r10]);
      r10 = r10.useAnswerTextStyle;
      r12 = Reflect.apply(r10, r1, []);
      r6[1] = r12;
      r10 = r8[10];
      r10 = Reflect.apply(r16, r1, [r10]);
      r10 = r10.useTextScale;
      r10 = Reflect.apply(r10, r1, []);
      r6[2] = r10;
      r3 = null;
      r2 = r12 == r3;
      r18 = void 0;
      if (!(r2)) {
        r18 = r12.color;
      }
      if (!(!(r18 == r3))) {
        r18 = r7.text;
      }
      r6[3] = r18;
      r2 = r12 == r3;
      r11 = void 0;
      if (!(r2)) {
        r11 = r12.scale;
      }
      if (!(!(r11 == r3))) {
        r11 = 1;
      }
      r6[4] = r11;
      r7 = make28077(r6);
      r6[5] = r7;
      r7 = r4[2];
      r13 = r7.useRef;
      r13 = Reflect.apply(r13, r1, [r3]);
      r6[6] = r13;
      r17 = r13.current;
      if (!(r17)) {
        r8 = r8[11];
        r8 = Reflect.apply(r16, r1, [r8]);
        r8 = r8.createDraftTailSplitter;
        r8 = Reflect.apply(r8, r1, []);
        r13.current = r8;
      }
      r8 = r7.useRef;
      r2 = false;
      r13 = Reflect.apply(r8, r1, [r2]);
      if (r15) {
        r2 = true;
        r13.current = r2;
      }
      r8 = r15;
      if (!(r15)) {
        r8 = r14;
      }
      if (!(r8)) {
        r8 = r13.current;
      }
      r6[7] = r8;
      r14 = r7.useMemo;
      r13 = [];
      r13[0] = r9;
      r13[1] = r8;
      r8 = make28078(r6);
      r14 = Reflect.apply(r14, r1, [r8, r13]);
      r6[8] = r14;
      r8 = r7.useMemo;
      r7 = [];
      r7[0] = r18;
      r7[1] = r12;
      r7[2] = r11;
      r7[3] = r10;
      r2 = r14 == r3;
      r10 = void 0;
      if (!(r2)) {
        r10 = r14.head;
      }
      r6 = make28079(r6);
      r7[4] = r10;
      r17 = Reflect.apply(r8, r1, [r6, r7]);
      if (!(r14)) {
        r6 = r4[6];
        r8 = r6.jsx;
        r6 = r4[4];
        r7 = r6.default;
        r6 = {children: null};
        r6.children = r9;
        r6 = Reflect.apply(r8, r1, [r7, r6]);
        return r6;
      }
      r16 = r15;
      if (r16) {
        r16 = r5;
      }
      r12 = r4[6];
      r6 = r12.jsxs;
      r5 = r12.Fragment;
      r9 = r12.jsx;
      r11 = r4[4];
      r8 = r11.default;
      r7 = {streaming: null, children: null};
      r7.streaming = r15;
      r10 = r14.head;
      r7.children = r10;
      r8 = Reflect.apply(r9, r1, [r8, r7]);
      r7 = [];
      r7[0] = r8;
      r8 = r14.fence;
      if (!(r8)) {
        r9 = r14.plain;
        r8 = null;
        if (r9) {
          r13 = r12.jsx;
          r9 = r4[5];
          r10 = r9.default;
          r9 = {text: null, caretColor: null, style: null, caret: null};
          r19 = r14.tail;
          r9.text = r19;
          r9.caretColor = r18;
          r9.style = r17;
          r9.caret = r16;
          r8 = Reflect.apply(r13, r1, [r10, r9]);
        }
      } else {
        r10 = r12.jsx;
        r9 = r4[3];
        r9 = r9.View;
        r16 = r14.head;
        r13 = void 0;
        if (r16) {
          r4 = r4[8];
          r13 = r4.fenceTail;
        }
        r4 = {style: null, children: null};
        r4.style = r13;
        r13 = r12.jsx;
        r12 = r11.default;
        r11 = {streaming: null, children: null};
        r11.streaming = r15;
        r14 = r14.tail;
        r11.children = r14;
        r11 = Reflect.apply(r13, r1, [r12, r11]);
        r4.children = r11;
        r8 = Reflect.apply(r10, r1, [r9, r4]);
      }
      r4 = {children: null};
      r7[1] = r8;
      r4.children = r7;
      r4 = Reflect.apply(r6, r1, [r5, r4]);
      return r4;
    }, env);
  }

  // F28077 · tailMetric
  function make28077(env) {
    return H.capture(function tailMetric(arg1) {
    }, env);
  }

  // F28078
  function make28078(env) {
    return H.capture(function fn28078() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[7];
      r0 = null;
      if (r2) {
        r2 = r1[6];
        r3 = r2.current;
        r2 = r3.split;
        r1 = r1[0];
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F28079
  function make28079(env) {
    return H.capture(function fn28079() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = env;
      r3 = {color: null, fontSize: null, lineHeight: null};
      r4 = r6[3];
      r3.color = r4;
      r4 = r6[5];
      r5 = r6[4];
      r0 = 16;
      r0 = r0 * r5;
      if (!(typeof r4 === "function")) {
        r12 = "Trying to call a non-function";
        r7 = H.invalid(r12);
      }
      r7 = r6[2];
      r1 = 1;
      r2 = r7 === r1;
      r7 = r0;
      if (r2) {
        r8 = globalThis;
        r9 = H.globalValue("Math");
        r8 = r9.round;
        r7 = Reflect.apply(r8, r9, [r0]);
      }
      r3.fontSize = r7;
      r0 = 28;
      r0 = r0 * r5;
      if (!(typeof r4 === "function")) {
        r12 = "Trying to call a non-function";
        r4 = H.invalid(r12);
      }
      r4 = r0;
      if (r2) {
        r5 = globalThis;
        r7 = H.globalValue("Math");
        r5 = r7.round;
        r4 = Reflect.apply(r5, r7, [r0]);
      }
      r3.lineHeight = r4;
      r9 = r6[1];
      r4 = null;
      r2 = r9 == r4;
      r8 = void 0;
      if (!(r2)) {
        r8 = r9.fontWeight;
      }
      r7 = null;
      if (r8) {
        r8 = {fontWeight: null};
        r10 = r9.fontWeight;
        r8.fontWeight = r10;
        r7 = r8;
      }
      r12 = r3;
      r11 = r7;
      r7 = H.spread(r12, r11);
      r2 = r9 == r4;
      r8 = void 0;
      if (!(r2)) {
        r8 = r9.fontFamily;
      }
      r7 = null;
      if (r8) {
        r8 = {fontFamily: null};
        r9 = r9.fontFamily;
        r8.fontFamily = r9;
        r7 = r8;
      }
      r12 = r3;
      r11 = r7;
      r7 = H.spread(r12, r11);
      r6 = r6[8];
      r2 = r6 == r4;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6.head;
      }
      r4 = null;
      if (r5) {
        r4 = {marginTop: 16};
      }
      r12 = r3;
      r11 = r4;
      r4 = H.spread(r12, r11);
      return r3;
    }, env);
  }

  return make2610(void 0);
};
