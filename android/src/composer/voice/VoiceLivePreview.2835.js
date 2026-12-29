// Metro 2835 · VoiceLivePreview
module.exports = function(H) {
  // F2836
  function make2836(env) {
    return H.capture(function module2835(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make18474(scope);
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
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const value9 = dependencies[4];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      scope[6] = 600;
      scope[7] = 4;
      scope[8] = 18;
      scope[9] = 500;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {box: null, scroll: null, scrollContent: null, content: null, text: null, caret: null};
      const value11 = {height: 76, minHeight: 76, maxHeight: 76, overflow: "hidden"};
      value10.box = value11;
      const value12 = {flex: 1};
      value10.scroll = value12;
      const value13 = {paddingTop: 4};
      value10.scrollContent = value13;
      const value14 = {position: "relative"};
      value10.content = value14;
      const value15 = {fontSize: 16, lineHeight: 24, includeFontPadding: false};
      value10.text = value15;
      const value16 = {position: "absolute", width: 2, height: 18};
      value10.caret = value16;
      const value17 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[10] = value17;
      return void 0;
    }, env);
  }

  // F18474 · VoiceLivePreview
  function make18474(env) {
    return H.capture(function VoiceLivePreview(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var step;
      r23 = env;
      r11 = H.scope(env);
      r5 = arg1;
      r9 = r5.base;
      r11[0] = r9;
      r8 = r5.active;
      r11[1] = r8;
      r30 = r5.placeholderColor;
      r31 = r5.textColor;
      r3 = void 0;
      r11[2] = r3;
      r11[3] = r3;
      r11[4] = r3;
      r11[5] = r3;
      r11[6] = r3;
      r6 = r23[0];
      r5 = r23[1];
      r7 = r5[5];
      r7 = Reflect.apply(r6, r3, [r7]);
      r7 = r7.useT;
      r29 = Reflect.apply(r7, r3, []);
      r5 = r5[6];
      r5 = Reflect.apply(r6, r3, [r5]);
      r5 = r5.useTheme;
      r5 = Reflect.apply(r5, r3, []);
      r21 = r5.colors;
      r7 = r23[2];
      r10 = r7.default;
      r6 = r10.useState;
      r5 = "";
      r6 = Reflect.apply(r6, r10, [r5]);
      r12 = r6;
      r5 = H.begin(r12);
      r6 = r12;
      step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
      r6 = r5;
      r2 = r6 === r3;
      r6 = void 0;
      if (!(r2)) {
        r6 = r10;
      }
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r5); if (step) { r12 = step.value; } else { r5 = r12 = void 0; };
        r13 = r5;
        r4 = r13 === r3;
        r10 = void 0;
        r2 = r4;
        if (!(r4)) {
          r10 = r12;
          r2 = r4;
        }
      }
      r11[2] = r10;
      if (!(r2)) {
        H.close(r5, false);
      }
      r10 = r7.default;
      r5 = r10.useState;
      r5 = Reflect.apply(r5, r10, [r9]);
      r13 = r5;
      r10 = H.begin(r13);
      r5 = r13;
      step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
      r5 = r10;
      r2 = r5 === r3;
      r5 = void 0;
      if (!(r2)) {
        r5 = r12;
      }
      r12 = void 0;
      if (!(r2)) {
        step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
        r14 = r10;
        r4 = r14 === r3;
        r12 = void 0;
        r2 = r4;
        if (!(r4)) {
          r12 = r13;
          r2 = r4;
        }
      }
      r11[3] = r12;
      if (!(r2)) {
        H.close(r10, false);
      }
      r13 = r7.default;
      r12 = r13.useState;
      r10 = {x: 0, y: 0};
      r12 = Reflect.apply(r12, r13, [r10]);
      r13 = r12;
      r10 = H.begin(r13);
      r12 = r13;
      step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
      r14 = r10;
      r2 = r14 === r3;
      r22 = void 0;
      if (!(r2)) {
        r22 = r12;
      }
      r12 = void 0;
      if (!(r2)) {
        step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
        r14 = r10;
        r4 = r14 === r3;
        r12 = void 0;
        r2 = r4;
        if (!(r4)) {
          r12 = r13;
          r2 = r4;
        }
      }
      r11[4] = r12;
      if (!(r2)) {
        H.close(r10, false);
      }
      r13 = r7.default;
      r12 = r13.useRef;
      r15 = r23[3];
      r10 = r15.Animated;
      r10 = r10.Value;
      r14 = void 0;
      r0 = 1;
      r34 = r14;
      r33 = r0;
      r10 = Reflect.construct(r10, [r33]);
      r10 = H.isObject(r10) ? r10 : r14;
      r10 = Reflect.apply(r12, r13, [r10]);
      r20 = r10.current;
      r11[5] = r20;
      r12 = r7.default;
      r10 = r12.useRef;
      r2 = null;
      r12 = Reflect.apply(r10, r12, [r2]);
      r11[6] = r12;
      r14 = r7.default;
      r13 = r14.useEffect;
      r10 = [];
      r10[0] = r8;
      r10[1] = r9;
      r9 = make29292(r11);
      r9 = Reflect.apply(r13, r14, [r9, r10]);
      r13 = r7.default;
      r10 = r13.useEffect;
      r9 = [];
      r9[0] = r8;
      r9[1] = r20;
      r8 = make29293(r11);
      r8 = Reflect.apply(r10, r13, [r8, r9]);
      r10 = r7.default;
      r9 = r10.useCallback;
      r8 = [];
      r7 = make29294(r11);
      r26 = Reflect.apply(r9, r10, [r7, r8]);
      r6 = r5 + r6;
      r5 = r6.length;
      r2 = r23[6];
      r24 = r6;
      if (!(!(r5 > r2))) {
        r5 = r6.slice;
        r1 = -600;
        r24 = Reflect.apply(r5, r6, [r1]);
      }
      r16 = r23[5];
      r7 = r16.jsx;
      r6 = r15.View;
      r5 = {style: null, children: null};
      r18 = r23[10];
      r8 = r18.box;
      r5.style = r8;
      r10 = r16.jsx;
      r9 = r15.ScrollView;
      r8 = {ref: null, style: null, contentContainerStyle: null, showsVerticalScrollIndicator: false, scrollEnabled: false, onContentSizeChange: null, children: null};
      r8.ref = r12;
      r12 = r18.scroll;
      r8.style = r12;
      r12 = r18.scrollContent;
      r8.contentContainerStyle = r12;
      r11 = make29295(r11);
      r8.onContentSizeChange = r11;
      r13 = r16.jsxs;
      r12 = r15.View;
      r11 = {style: null, children: null};
      r14 = r18.content;
      r11.style = r14;
      r19 = r16.jsx;
      r25 = r23[4];
      r17 = r25.default;
      r14 = {style: null, onTextLayout: null, children: null};
      r28 = r18.text;
      r27 = [];
      r27[0] = r28;
      r28 = {color: null};
      r28.color = r31;
      r27[1] = r28;
      r14.style = r27;
      r14.onTextLayout = r26;
      if (!(r24)) {
        r27 = r16.jsx;
        r26 = r25.default;
        r25 = {style: null, children: null};
        r28 = {color: null};
        r28.color = r30;
        r25.style = r28;
        r28 = "misc.voice.transcribing";
        r28 = Reflect.apply(r29, r3, [r28]);
        r25.children = r28;
        r24 = Reflect.apply(r27, r3, [r26, r25]);
      }
      r14.children = r24;
      r17 = Reflect.apply(r19, r3, [r17, r14]);
      r14 = [];
      r14[0] = r17;
      r17 = r16.jsx;
      r15 = r15.Animated;
      r16 = r15.View;
      r15 = {style: null};
      r19 = r18.caret;
      r18 = [];
      r18[0] = r19;
      r19 = {left: null, top: null, backgroundColor: null, opacity: null};
      r24 = r22.x;
      r24 = r24 + r0;
      r19.left = r24;
      r2 = r23[7];
      r22 = r22.y;
      r22 = r2 + r22;
      r19.top = r22;
      r21 = r21.primary;
      r19.backgroundColor = r21;
      r19.opacity = r20;
      r18[1] = r19;
      r15.style = r18;
      r15 = Reflect.apply(r17, r3, [r16, r15]);
      r14[1] = r15;
      r11.children = r14;
      r11 = Reflect.apply(r13, r3, [r12, r11]);
      r8.children = r11;
      r8 = Reflect.apply(r10, r3, [r9, r8]);
      r5.children = r8;
      r5 = Reflect.apply(r7, r3, [r6, r5]);
      return r5;
    }, env);
  }

  // F29292
  function make29292(env) {
    return H.capture(function fn29292() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r1 = r3[1];
      r0 = void 0;
      if (!(r1)) {
        return r0;
      }
      r2 = r3[3];
      r1 = r3[0];
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r3[2];
      r1 = "";
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[7];
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.subscribeVoiceInputEvents;
      r1 = {onPartial: null, onResult: null};
      r4 = make35209(r3);
      r1.onPartial = r4;
      r3 = make35210(r3);
      r1.onResult = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F29293
  function make29293(env) {
    return H.capture(function fn29293() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r3 = env;
      r2 = r3[1];
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r2 = H.scope(env);
      r13 = r3[5];
      r3 = r13.setValue;
      r0 = 1;
      r3 = Reflect.apply(r3, r13, [r0]);
      r10 = env.p;
      r8 = r10[3];
      r5 = r8.Animated;
      r4 = r5.loop;
      r7 = r8.Animated;
      r6 = r7.sequence;
      r11 = r8.Animated;
      r9 = r11.timing;
      r3 = {toValue: 0, duration: 1, useNativeDriver: true, isInteraction: false};
      r9 = Reflect.apply(r9, r11, [r13, r3]);
      r3 = [];
      r3[0] = r9;
      r11 = r8.Animated;
      r9 = r11.delay;
      r0 = 499;
      r9 = Reflect.apply(r9, r11, [r0]);
      r3[1] = r9;
      r12 = r8.Animated;
      r11 = r12.timing;
      r9 = {toValue: 1, duration: 1, useNativeDriver: true, isInteraction: false};
      r9 = Reflect.apply(r11, r12, [r13, r9]);
      r3[2] = r9;
      r9 = r8.Animated;
      r8 = r9.delay;
      r1 = r10[9];
      r8 = Reflect.apply(r8, r9, [r1]);
      r3[3] = r8;
      r3 = Reflect.apply(r6, r7, [r3]);
      r4 = Reflect.apply(r4, r5, [r3]);
      r2[0] = r4;
      r3 = r4.start;
      r3 = Reflect.apply(r3, r4, []);
      r2 = make35211(r2);
      return r2;
    }, env);
  }

  // F29294
  function make29294(env) {
    return H.capture(function fn29294(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r4 = arg1;
      r4 = r4.nativeEvent;
      r6 = r4.lines;
      if (r6) {
        r4 = r6.length;
        r2 = 0;
        if (!(r4 === r2)) {
          r5 = env;
          r4 = H.scope(null);
          r7 = r6.length;
          r0 = 1;
          r0 = r7 - r0;
          r12 = r6[r0];
          r6 = {x: null, y: null};
          r7 = globalThis;
          r10 = H.globalValue("Math");
          r9 = r10.round;
          r11 = r12.x;
          r8 = r12.width;
          r8 = r11 + r8;
          r8 = Reflect.apply(r9, r10, [r8]);
          r6.x = r8;
          r9 = H.globalValue("Math");
          r8 = r9.round;
          r10 = r12.y;
          r11 = H.globalValue("Math");
          r7 = r11.max;
          r12 = r12.height;
          r13 = env.p;
          r3 = r13[8];
          r1 = r12 - r3;
          r0 = 2;
          r0 = r1 / r0;
          r7 = Reflect.apply(r7, r11, [r2, r0]);
          r7 = r10 + r7;
          r7 = Reflect.apply(r8, r9, [r7]);
          r6.y = r7;
          r4[0] = r6;
          r5 = r5[4];
          r3 = void 0;
          r4 = make35212(r4);
          r4 = Reflect.apply(r5, r3, [r4]);
          return r3;
        }
      }
      r3 = void 0;
      return r3;
    }, env);
  }

  // F29295 · onContentSizeChange
  function make29295(env) {
    return H.capture(function onContentSizeChange() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r1 = r1[6];
      r4 = r1.current;
      r0 = null;
      r0 = r4 == r0;
      r1 = void 0;
      if (!(r0)) {
        r3 = r4.scrollToEnd;
        r2 = {animated: false};
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F35209 · onPartial
  function make35209(env) {
    return H.capture(function onPartial(arg1) {
      const value = env[2];
      return value(arg1);
    }, env);
  }

  // F35210 · onResult
  function make35210(env) {
    return H.capture(function onResult(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = env;
      r1 = r1[2];
      if (!(r2)) {
        r2 = "";
      }
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r2]);
      return r0;
    }, env);
  }

  // F35211
  function make35211(env) {
    return H.capture(function fn35211() {
      const value = env[0];
      const get_stop = value.stop;
      Reflect.apply(get_stop, value, []);
      const get_p = env.p;
      const value2 = get_p[5];
      const get_setValue = value2.setValue;
      Reflect.apply(get_setValue, value2, [1]);
      return void 0;
    }, env);
  }

  // F35212
  function make35212(env) {
    return H.capture(function fn35212(arg1) {
      var r0, r1, r2, r3, r4;
      r1 = arg1;
      r3 = r1.x;
      r0 = env;
      r4 = r0[0];
      r2 = r4.x;
      r0 = r4;
      if (!(!(r3 === r2))) {
        r3 = r1.y;
        r2 = r4.y;
        r0 = r4;
        if (!(!(r3 === r2))) {
          r0 = r1;
        }
      }
      return r0;
    }, env);
  }

  return make2836(void 0);
};
