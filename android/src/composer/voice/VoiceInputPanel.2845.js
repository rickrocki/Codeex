// Metro 2845 · VoiceInputPanel
module.exports = function(H) {
  // F2846
  function make2846(env) {
    return H.capture(function module2845(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = H.scope(env);
      r6 = metroRequire;
      r4[0] = r6;
      r7 = exports;
      r5 = dependencies;
      r4[1] = r5;
      r3 = make18504(r4);
      r4[16] = r3;
      r2 = void 0;
      r3 = make18506(r2);
      r4[18] = r3;
      r3 = make18507(r2);
      r4[19] = r3;
      r3 = globalThis;
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r9, r10, [r7, r8, r3]);
      r3 = make18505(r4);
      r7.default = r3;
      r3 = r5[0];
      r8 = Reflect.apply(r6, r2, [r3]);
      r7 = r8.default;
      r3 = r5[1];
      r3 = Reflect.apply(r6, r2, [r3]);
      r3 = Reflect.apply(r7, r8, [r3]);
      r4[2] = r3;
      r3 = r5[2];
      r3 = Reflect.apply(r6, r2, [r3]);
      r4[3] = r3;
      r7 = r5[0];
      r9 = Reflect.apply(r6, r2, [r7]);
      r8 = r9.default;
      r7 = r5[3];
      r7 = Reflect.apply(r6, r2, [r7]);
      r7 = Reflect.apply(r8, r9, [r7]);
      r4[4] = r7;
      r7 = r5[4];
      r9 = Reflect.apply(r6, r2, [r7]);
      r8 = r9.default;
      r7 = r5[5];
      r7 = Reflect.apply(r6, r2, [r7]);
      r7 = Reflect.apply(r8, r9, [r7]);
      r4[5] = r7;
      r7 = r5[6];
      r7 = Reflect.apply(r6, r2, [r7]);
      r4[6] = r7;
      r5 = r5[7];
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.VOICE_MESSAGE_MODE_AVAILABLE;
      if (!(r5)) {
        r6 = [];
      } else {
        r5 = [];
        r7 = {value: "message", labelKey: "settings.voiceInput.note.title"};
        r5[0] = r7;
        r6 = r5;
      }
      r5 = [];
      r11 = 0;
      r13 = r5;
      r12 = r6;
      r0 = H.append(r13, r12, r11);
      r6 = {value: "transcribe", labelKey: "settings.voiceInput.mode.transcribe"};
      H.own(r5, r0, r6, true);
      r4[7] = r5;
      r0 = 220;
      r4[8] = r0;
      r0 = 28;
      r4[9] = r0;
      r1 = 4;
      r4[10] = r1;
      r4[11] = r0;
      r0 = 200;
      r4[12] = r0;
      r0 = 12;
      r4[13] = r0;
      r0 = 248;
      r4[14] = r0;
      r5 = {code: "(function VoiceInputPanelTsx1(){let[BAR_MIN,waveform,index,BAR_MAX,color]=this.__closure;return{height:BAR_MIN+(waveform.value[index]||0)*(BAR_MAX-BAR_MIN),backgroundColor:color};})"};
      r4[15] = r5;
      r5 = {code: "(function VoiceInputPanelTsx2(){let[indicatorX,indicatorWidth]=this.__closure;return{left:indicatorX.value,width:indicatorWidth.value};})"};
      r4[17] = r5;
      r6 = r3.StyleSheet;
      r5 = r6.create;
      r3 = {panel: null, segments: null, indicator: null, segment: null, label: null, bottom: null, wave: null, bar: null, time: null};
      r7 = {position: "absolute", bottom: 48, borderRadius: 16, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 8, gap: 8, zIndex: 20};
      r3.panel = r7;
      r7 = {flexDirection: "row", gap: 2, borderRadius: 999, position: "relative"};
      r3.segments = r7;
      r7 = {position: "absolute", top: 0, bottom: 0, borderRadius: 999};
      r3.indicator = r7;
      r7 = {flex: 1, alignItems: "center", justifyContent: "center", paddingVertical: 6, borderRadius: 999};
      r3.segment = r7;
      r7 = {fontSize: 13, fontWeight: "600"};
      r3.label = r7;
      r7 = {flexDirection: "row", alignItems: "center", gap: 10};
      r3.bottom = r7;
      r7 = {flex: 1, height: 28, flexDirection: "row", alignItems: "center", justifyContent: "space-between"};
      r3.wave = r7;
      r7 = {width: 3, borderRadius: 2};
      r3.bar = r7;
      r7 = {fontSize: 13, fontVariant: null, minWidth: 38, textAlign: "right"};
      r8 = ["tabular-nums"];
      r7.fontVariant = r8;
      r3.time = r7;
      r3 = Reflect.apply(r5, r6, [r3]);
      r4[20] = r3;
      return r2;
    }, env);
  }

  // F18504 · WaveBar
  function make18504(env) {
    return H.capture(function WaveBar(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r10 = env;
      r4 = arg1;
      r6 = r10[0];
      r5 = r10[1];
      r5 = r5[8];
      r2 = void 0;
      r5 = Reflect.apply(r6, r2, [r5]);
      r5 = r5.c;
      r0 = 2;
      r6 = Reflect.apply(r5, r2, [r0]);
      r9 = r4.index;
      r11 = r4.waveform;
      r4 = r4.color;
      r5 = r10[4];
      r7 = r5.useAnimatedStyle;
      r12 = r10[15];
      r8 = [];
      r8[0] = r12;
      r1 = r10[10];
      r8[1] = r1;
      r8[2] = r11;
      r8[3] = r9;
      r1 = r10[11];
      r8[4] = r1;
      r8[5] = r4;
      r4 = H.scope(null);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r4[3] = r2;
      r4[4] = r2;
      r16 = r8;
      r9 = H.begin(r16);
      r8 = r16;
      step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
      r8 = r9;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r11;
      }
      r15 = void 0;
      if (!(r1)) {
        r11 = r16;
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r3 = r12 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r11;
          r1 = r3;
        }
      }
      r4[0] = r15;
      r14 = void 0;
      if (!(r1)) {
        r11 = r16;
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r3 = r12 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r11;
          r1 = r3;
        }
      }
      r4[1] = r14;
      r13 = void 0;
      if (!(r1)) {
        r11 = r16;
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r12 = r9;
        r3 = r12 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r11;
          r1 = r3;
        }
      }
      r4[2] = r13;
      r12 = void 0;
      if (!(r1)) {
        r11 = r16;
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r17 = r9;
        r3 = r17 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r4[3] = r12;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r16 = step.value; } else { r9 = r16 = void 0; };
        r17 = r9;
        r3 = r17 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r16;
          r1 = r3;
        }
      }
      r4[4] = r11;
      if (!(r1)) {
        H.close(r9, false);
      }
      r4 = make35230(r4);
      r9 = [];
      r9[0] = r15;
      r9[1] = r14;
      r9[2] = r13;
      r9[3] = r12;
      r9[4] = r11;
      r4.__closure = r9;
      r0 = 2747516346387.0;
      r4.__workletHash = r0;
      r4.__initData = r8;
      r7 = Reflect.apply(r7, r2, [r4]);
      r4 = r6[0];
      if (!(!(r4 === r7))) {
        r4 = r6[1];
      } else {
        r8 = r10[6];
        r9 = r8.jsx;
        r5 = r5.default;
        r8 = r5.View;
        r5 = {style: null};
        r10 = r10[20];
        r11 = r10.bar;
        r10 = [];
        r10[0] = r11;
        r10[1] = r7;
        r5.style = r10;
        r5 = Reflect.apply(r9, r2, [r8, r5]);
        r0 = 0;
        r6[r0] = r7;
        r0 = 1;
        r6[r0] = r5;
        r4 = r5;
      }
      return r4;
    }, env);
  }

  // F18505 · VoiceInputPanel
  function make18505(env) {
    return H.capture(function VoiceInputPanel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42;
      r0 = null;
      return r0;
    }, env);
  }

  // F18506 · _temp2
  function make18506(env) {
    return H.capture(function _temp2() {
      return 0;
    }, env);
  }

  // F18507 · _temp
  function make18507(env) {
    return H.capture(function _temp() {
      return 0;
    }, env);
  }

  // F29317 · t3
  function make29317(env) {
    return H.capture(function t3() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r2 = r1[0];
      r3 = r2.current;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.measureInWindow;
        r1 = make35231(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F29318 · t4
  function make29318(env) {
    return H.capture(function t4() {
      const scope = H.scope(null);
      const value = env[18];
      value();
      const global_requestAnimationFrame = H.globalValue("requestAnimationFrame");
      const value2 = global_requestAnimationFrame(value);
      scope[0] = value2;
      return make35232(scope);
    }, env);
  }

  // F29319 · t5
  function make29319(env) {
    return H.capture(function t5(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      return make35233(scope);
    }, env);
  }

  // F29320 · t6
  function make29320(env) {
    return H.capture(function t6() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = r3[7];
            r7 = r3[2];
            r2 = r2[r7];
            if (!r2) { block = 25; continue; }
            r4 = r3[1];
            if (r4) { block = 29; continue; }
          case 25:
            r1 = void 0;
            return r1;
          case 29:
            r1 = r3[6];
            r0 = 0;
            if (r1) { block = 45; continue; }
            r4 = env.p;
            r0 = r4[8];
          case 45:
            r5 = r3[13];
            r4 = r5.current;
            if (!r4) { block = 70; continue; }
            r6 = r3[14];
            r6 = r6.current;
            r4 = r6 !== r7;
          case 70:
            r6 = r3[14];
            r6.current = r7;
            r6 = r5.current;
            if (r6) { block = 130; continue; }
            r1 = true;
            r5.current = r1;
            r6 = r3[10];
            r5 = r2.x;
            r6.value = r5;
            r6 = r3[11];
            r5 = r2.width;
            r6.value = r5;
            r1 = void 0;
            return r1;
          case 130:
            r5 = r3[10];
            if (r4) { block = 168; continue; }
            r4 = r2.x;
            r5.value = r4;
            r6 = r3[11];
            r4 = r2.width;
            r6.value = r4;
            block = 313; continue;
          case 168:
            r4 = env.p;
            r6 = r4[4];
            r8 = r6.withTiming;
            r7 = r2.x;
            r4 = {duration: null, easing: null};
            r4.duration = r0;
            r11 = r6.Easing;
            r10 = r11.out;
            r9 = r6.Easing;
            r9 = r9.cubic;
            r9 = Reflect.apply(r10, r11, [r9]);
            r4.easing = r9;
            r1 = void 0;
            r4 = Reflect.apply(r8, r1, [r7, r4]);
            r5.value = r4;
            r3 = r3[11];
            r5 = r6.withTiming;
            r4 = r2.width;
            r2 = {duration: null, easing: null};
            r2.duration = r0;
            r8 = r6.Easing;
            r7 = r8.out;
            r6 = r6.Easing;
            r6 = r6.cubic;
            r6 = Reflect.apply(r7, r8, [r6]);
            r2.easing = r6;
            r2 = Reflect.apply(r5, r1, [r4, r2]);
            r3.value = r2;
          case 313:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F29321 · t8
  function make29321(env) {
    return H.capture(function t8() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r3 = r5[1];
      if (!(r3)) {
        r2 = void 0;
        return r2;
      }
      r3 = H.scope(env);
      r4 = globalThis;
      r7 = H.globalValue("Date");
      r6 = r7.now;
      r6 = Reflect.apply(r6, r7, []);
      r3[0] = r6;
      r5 = r5[16];
      r0 = 0;
      r1 = void 0;
      r5 = Reflect.apply(r5, r1, [r0]);
      r5 = H.globalValue("setInterval");
      r4 = env.p;
      r2 = r4[12];
      r4 = make35234(r3);
      r4 = Reflect.apply(r5, r1, [r4, r2]);
      r3[1] = r4;
      r3 = make35235(r3);
      return r3;
    }, env);
  }

  // F29322 · t10
  function make29322(env) {
    return H.capture(function t10() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = env;
      r1 = r3[1];
      r0 = void 0;
      if (!(r1)) {
        return r0;
      }
      r1 = env.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[14];
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.subscribeVoiceInputEvents;
      r1 = {onPcm: null};
      r3 = make35236(r3);
      r1.onPcm = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F29323
  function make29323(env) {
    return H.capture(function fn29323(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r6 = env;
      r7 = env.p;
      r9 = H.scope(r7);
      r2 = arg1;
      r5 = r2.value;
      r9[0] = r5;
      r10 = r2.labelKey;
      r2 = r6[2];
      r1 = r5 === r2;
      r8 = r7[6];
      r4 = r8.jsx;
      r2 = r7[3];
      r3 = r2.Pressable;
      r2 = {onLayout: null, onPress: null, style: null, accessibilityRole: "tab", accessibilityState: null, accessibilityLabel: null, children: null};
      r11 = r6[19];
      r0 = void 0;
      r11 = Reflect.apply(r11, r0, [r5]);
      r2.onLayout = r11;
      r9 = make35238(r9);
      r2.onPress = r9;
      r11 = r7[20];
      r9 = r11.segment;
      r2.style = r9;
      r9 = {selected: null};
      r9.selected = r1;
      r2.accessibilityState = r9;
      r9 = r6[4];
      r12 = Reflect.apply(r9, r0, [r10]);
      r2.accessibilityLabel = r12;
      r8 = r8.jsx;
      r7 = r7[5];
      r7 = r7.default;
      r12 = r11.label;
      r11 = [];
      r11[0] = r12;
      r6 = r6[3];
      if (!(r1)) {
        r13 = r6.textMuted;
      } else {
        r13 = r6.text;
      }
      r6 = {numberOfLines: 1, style: null, children: null};
      r12 = {color: null};
      r12.color = r13;
      r11[1] = r12;
      r6.style = r11;
      r9 = Reflect.apply(r9, r0, [r10]);
      r6.children = r9;
      r6 = Reflect.apply(r8, r0, [r7, r6]);
      r2.children = r6;
      r2 = Reflect.apply(r4, r0, [r3, r2, r5]);
      return r2;
    }, env);
  }

  // F29324
  function make29324(env) {
    return H.capture(function fn29324(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[6];
      const get_jsx = value.jsx;
      const value2 = get_p[16];
      const value3 = {index: null, waveform: null, color: null};
      value3.index = arg2;
      const value4 = env[12];
      value3.waveform = value4;
      const value5 = env[3];
      const get_primary = value5.primary;
      value3.color = get_primary;
      return get_jsx(value2, value3, arg2);
    }, env);
  }

  // F35230 · VoiceInputPanelTsx1
  function make35230(env) {
    return H.capture(function VoiceInputPanelTsx1() {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r4 = r2[0];
      r1 = r2[1];
      r3 = r1.value;
      r1 = r2[2];
      r5 = r3[r1];
      if (!(r5)) {
        r5 = 0;
      }
      r1 = {height: null, backgroundColor: null};
      r3 = r2[3];
      r3 = r3 - r4;
      r3 = r5 * r3;
      r3 = r4 + r3;
      r1.height = r3;
      r2 = r2[4];
      r1.backgroundColor = r2;
      return r1;
    }, env);
  }

  // F35231
  function make35231(env) {
    return H.capture(function fn35231(arg1, arg2, arg3) {
      const scope = H.scope(null);
      const value = arg3 / 2;
      const value2 = arg1 + value;
      const value3 = env[17];
      const value4 = value3 / 2;
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_p = env.p;
      const value5 = get_p[13];
      const global_Math2 = H.globalValue("Math");
      const get_min = global_Math2.min;
      const value6 = env[5];
      const value7 = value6 - value3;
      const value8 = value7 - value5;
      const value9 = value2 - value4;
      const value10 = Reflect.apply(get_min, global_Math2, [value9, value8]);
      const value11 = Reflect.apply(get_max, global_Math, [value5, value10]);
      const value12 = value11 - arg1;
      scope[0] = value12;
      const value13 = env[9];
      const value14 = make37880(scope);
      value13(value14);
      return void 0;
    }, env);
  }

  // F35232
  function make35232(env) {
    return H.capture(function fn35232() {
      const global_cancelAnimationFrame = H.globalValue("cancelAnimationFrame");
      const value = env[0];
      return global_cancelAnimationFrame(value);
    }, env);
  }

  // F35233
  function make35233(env) {
    return H.capture(function fn35233(arg1) {
      const scope = H.scope(env);
      const get_nativeEvent = arg1.nativeEvent;
      const get_layout = get_nativeEvent.layout;
      const get_x = get_layout.x;
      scope[0] = get_x;
      const get_width = get_layout.width;
      scope[1] = get_width;
      const get_p = env.p;
      const value = get_p[8];
      const value2 = make37881(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F35234
  function make35234(env) {
    return H.capture(function fn35234() {
      const scope = H.scope(null);
      const global_Math = H.globalValue("Math");
      const get_floor = global_Math.floor;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      const value2 = env[0];
      const value3 = value - value2;
      const value4 = value3 / 1000;
      const value5 = Reflect.apply(get_floor, global_Math, [value4]);
      scope[0] = value5;
      const get_p = env.p;
      const value6 = get_p[16];
      const value7 = make37882(scope);
      value6(value7);
      return void 0;
    }, env);
  }

  // F35235
  function make35235(env) {
    return H.capture(function fn35235() {
      const global_clearInterval = H.globalValue("clearInterval");
      const value = env[1];
      return global_clearInterval(value);
    }, env);
  }

  // F35236 · onPcm
  function make35236(env) {
    return H.capture(function onPcm(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r14 = env.p;
            r13 = r14[0];
            r12 = r14[1];
            r12 = r12[15];
            r10 = void 0;
            r12 = Reflect.apply(r13, r10, [r12]);
            r13 = r12.waveformLevels;
            r9 = r14[9];
            r12 = arg1;
            r13 = Reflect.apply(r13, r10, [r12, r9]);
            r12 = globalThis;
            r12 = H.globalValue("Array");
            r15 = void 0;
            r20 = r15;
            r19 = r9;
            r12 = Reflect.construct(r12, [r19]);
            r12 = H.isObject(r12) ? r12 : r15;
            r6 = 1;
            r7 = 0.35;
            r8 = 0.65;
            r4 = 0.5;
            r1 = 0;
            if (!(r1 < r9)) { block = 214; continue; }
          case 109:
            r17 = r13[r1];
            r15 = r11[15];
            r16 = r15.current;
            r16 = r16[r1];
            r2 = r1;
            if (r17 > r16) { block = 160; continue; }
            r16 = r15.current;
            r16 = r16[r2];
            r3 = r16 * r4;
            r16 = r13[r2];
            r0 = r16 * r4;
            r0 = r3 + r0;
            block = 185; continue;
          case 160:
            r16 = r15.current;
            r16 = r16[r2];
            r5 = r16 * r7;
            r16 = r13[r2];
            r3 = r16 * r8;
            r0 = r5 + r3;
          case 185:
            r12[r2] = r0;
            r16 = r15.current;
            r15 = r12[r2];
            r16[r2] = r15;
            r1 = r2 + r6;
            r9 = r14[9];
            if (r1 < r9) { block = 109; continue; }
          case 214:
            r11 = r11[12];
            r11.value = r12;
            return r10;
        }
      }
    }, env);
  }

  // F35237 · VoiceInputPanelTsx2
  function make35237(env) {
    return H.capture(function VoiceInputPanelTsx2() {
      const value = {left: null, width: null};
      const value2 = env[0];
      const get_value = value2.value;
      value.left = get_value;
      const value3 = env[1];
      const get_value2 = value3.value;
      value.width = get_value2;
      return value;
    }, env);
  }

  // F35238 · onPress
  function make35238(env) {
    return H.capture(function onPress() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_setVoiceInputMode = value4.setVoiceInputMode;
      const value5 = env[0];
      return get_setVoiceInputMode(value5);
    }, env);
  }

  // F37880
  function make37880(env) {
    return H.capture(function fn37880(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r1 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.abs;
      r1 = env;
      r1 = r1[0];
      r3 = r2 - r1;
      r3 = Reflect.apply(r4, r5, [r3]);
      r0 = 0.5;
      if (!(!(r3 < r0))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F37881
  function make37881(env) {
    return H.capture(function fn37881(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r0 = arg1;
            r1 = env.p;
            r3 = r1[0];
            r1 = r0[r3];
            if (!r1) { block = 46; continue; }
            r5 = r1.x;
            r2 = r4[0];
            if (!(r5 === r2)) { block = 46; continue; }
            r2 = r1.width;
            r1 = r4[1];
            if (r2 === r1) { block = 87; continue; }
          case 46:
            r1 = {};
            r7 = r1;
            r6 = r0;
            r2 = H.spread(r7, r6);
            r2 = {x: null, width: null};
            r5 = r4[0];
            r2.x = r5;
            r4 = r4[1];
            r2.width = r4;
            H.own(r1, r3, r2, true);
            return r1;
          case 87:
            return r0;
        }
      }
    }, env);
  }

  // F37882
  function make37882(env) {
    return H.capture(function fn37882(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = env;
      r0 = r0[0];
      if (!(!(r1 === r0))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  return make2846(void 0);
};
