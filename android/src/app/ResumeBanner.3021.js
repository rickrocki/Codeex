// Metro 3021 · ResumeBanner
module.exports = function(H) {
  // F3022
  function make3022(env) {
    return H.capture(function module3021(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ResumeBanner = make19214(scope);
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
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[4];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[5];
      const imported8 = metroRequire(value12);
      scope[6] = imported8;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value13 = {host: null, card: null, text: null};
      const value14 = {position: "absolute", left: 0, right: 0, top: 0, alignItems: "center", paddingHorizontal: 16};
      value13.host = value14;
      const value15 = {maxWidth: 520, paddingVertical: 8, paddingHorizontal: 14, borderRadius: 12, borderCurve: "continuous", borderWidth: null, shadowColor: null, shadowOpacity: 0.24, shadowRadius: 12, elevation: 6};
      const get_StyleSheet2 = imported3.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value15.borderWidth = get_hairlineWidth;
      const value16 = dependencies[12];
      const imported9 = metroRequire(value16);
      const get_ink = imported9.ink;
      const get_shadow = get_ink.shadow;
      value15.shadowColor = get_shadow;
      value13.card = value15;
      const value17 = {fontSize: 13};
      value13.text = value17;
      const value18 = Reflect.apply(get_create, get_StyleSheet, [value13]);
      scope[7] = value18;
      return void 0;
    }, env);
  }

  // F19214 · ResumeBanner
  function make19214(env) {
    return H.capture(function ResumeBanner() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, step;
      r7 = arguments[0];
      r1 = void 0;
      if (!(!(r7 === r1))) {
        r7 = {};
      }
      r15 = r7.awayReview;
      if (!(!(r15 === r1))) {
        r15 = "";
      }
      r17 = r7.onOpenAwayReview;
      r20 = r7.staleRouteHint;
      if (!(!(r20 === r1))) {
        r20 = false;
      }
      r31 = env;
      r11 = H.scope(env);
      r11[0] = r1;
      r11[1] = r1;
      r11[2] = r1;
      r10 = r31[0];
      r9 = r31[1];
      r7 = r9[6];
      r7 = Reflect.apply(r10, r1, [r7]);
      r7 = r7.useTheme;
      r7 = Reflect.apply(r7, r1, []);
      r24 = r7.colors;
      r7 = r9[7];
      r7 = Reflect.apply(r10, r1, [r7]);
      r7 = r7.useT;
      r22 = Reflect.apply(r7, r1, []);
      r7 = r9[8];
      r7 = Reflect.apply(r10, r1, [r7]);
      r7 = r7.useSafeAreaInsets;
      r12 = Reflect.apply(r7, r1, []);
      r13 = r31[2];
      r14 = r13.default;
      r8 = r14.useState;
      r7 = make30403(r31);
      r8 = Reflect.apply(r8, r14, [r7]);
      r16 = r8;
      r7 = H.begin(r16);
      r8 = r16;
      step = H.next(r7); if (step) { r14 = step.value; } else { r7 = r14 = void 0; };
      r8 = r7;
      r3 = r8 === r1;
      r8 = void 0;
      if (!(r3)) {
        r8 = r14;
      }
      r14 = void 0;
      if (!(r3)) {
        step = H.next(r7); if (step) { r16 = step.value; } else { r7 = r16 = void 0; };
        r18 = r7;
        r2 = r18 === r1;
        r14 = void 0;
        r3 = r2;
        if (!(r2)) {
          r14 = r16;
          r3 = r2;
        }
      }
      r11[0] = r14;
      if (!(r3)) {
        H.close(r7, false);
      }
      r18 = r13.default;
      r16 = r18.useEffect;
      r14 = [];
      r7 = make30404(r11);
      r7 = Reflect.apply(r16, r18, [r7, r14]);
      r3 = null;
      r4 = r8 !== r3;
      r11[1] = r4;
      r14 = r13.default;
      r7 = r14.useState;
      r2 = false;
      r7 = Reflect.apply(r7, r14, [r2]);
      r18 = r7;
      r14 = H.begin(r18);
      r7 = r18;
      step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
      r7 = r14;
      r2 = r7 === r1;
      r7 = void 0;
      if (!(r2)) {
        r7 = r16;
      }
      r16 = void 0;
      if (!(r2)) {
        step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
        r19 = r14;
        r5 = r19 === r1;
        r16 = void 0;
        r2 = r5;
        if (!(r5)) {
          r16 = r18;
          r2 = r5;
        }
      }
      r11[2] = r16;
      if (!(r2)) {
        H.close(r14, false);
      }
      r18 = r13.default;
      r16 = r18.useEffect;
      r14 = [];
      r14[0] = r4;
      r11 = make30405(r11);
      r11 = Reflect.apply(r16, r18, [r11, r14]);
      r11 = r4;
      if (r4) {
        r11 = r7;
      }
      r7 = "";
      r14 = r7;
      if (!(r4)) {
        if (!(!(r15 == r3))) {
          r15 = r7;
        }
        r14 = r15;
      }
      if (!(r11)) {
        r11 = r14 !== r7;
      }
      r16 = r13.default;
      r15 = r16.useRef;
      r15 = Reflect.apply(r15, r16, [r8]);
      if (r4) {
        r15.current = r8;
      }
      if (!(!(r8 == r3))) {
        r8 = r15.current;
      }
      r15 = r13.default;
      r13 = r15.useRef;
      r13 = Reflect.apply(r13, r15, [r14]);
      if (!(r14 === r7)) {
        r13.current = r14;
      }
      r16 = r14;
      if (!(r16)) {
        r16 = r13.current;
      }
      r9 = r9[11];
      r9 = Reflect.apply(r10, r1, [r9]);
      r10 = r9.useSpringPresence;
      r9 = {fromY: -8};
      r14 = Reflect.apply(r10, r1, [r11, r9]);
      r9 = r14.mounted;
      if (!(r9)) {
        return r3;
      }
      if (!(!(r8 === r3))) {
        if (!(r16)) {
          return r3;
        }
      }
      r2 = r8 !== r3;
      if (r2) {
        r10 = r8.phase;
        r9 = "stalled";
        r2 = r10 === r9;
      }
      r5 = r8 == r3;
      r23 = void 0;
      if (!(r5)) {
        r23 = r8.offline;
      }
      if (!(!(r23 == r3))) {
        r23 = null;
      }
      r5 = r2;
      if (!(r5)) {
        r5 = r23 !== r3;
      }
      if (!(r4)) {
        r4 = r16 === r7;
      }
      r19 = r31[6];
      r9 = r19.jsx;
      r7 = r31[3];
      r8 = r7.View;
      r7 = {pointerEvents: "box-none", style: null, children: null};
      r21 = r31[7];
      r11 = r21.host;
      r10 = [];
      r10[0] = r11;
      r11 = {paddingTop: null};
      r12 = r12.top;
      r0 = 8;
      r12 = r12 + r0;
      r11.paddingTop = r12;
      r10[1] = r11;
      r7.style = r10;
      r12 = r19.jsx;
      r10 = r31[4];
      r10 = r10.default;
      r11 = r10.View;
      r10 = {accessibilityLiveRegion: "polite", style: null, children: null};
      r15 = r21.card;
      r13 = [];
      r13[0] = r15;
      r15 = {backgroundColor: null, borderColor: null};
      r18 = r24.menuBg;
      r15.backgroundColor = r18;
      r18 = r24.border;
      r15.borderColor = r18;
      r13[1] = r15;
      r15 = r14.contentStyle;
      r13[2] = r15;
      r14 = r14.shadowOffStyle;
      r13[3] = r14;
      r10.style = r13;
      if (!(r4)) {
        r15 = r19.jsx;
        r13 = r31[5];
        r14 = r13.default;
        r4 = r17 !== r1;
        r18 = void 0;
        if (r4) {
          r18 = "button";
        }
        r13 = {accessibilityRole: null, suppressHighlighting: null, style: null, onPress: null, children: null};
        r13.accessibilityRole = r18;
        r13.suppressHighlighting = r4;
        r25 = r21.text;
        r18 = [];
        r18[0] = r25;
        r25 = {color: null};
        r26 = r24.text;
        r25.color = r26;
        r18[1] = r25;
        r13.style = r18;
        r13.onPress = r17;
        r13.children = r16;
        r13 = Reflect.apply(r15, r1, [r14, r13]);
      } else {
        r16 = r19.jsxs;
        r15 = r19.Fragment;
        r25 = r19.jsxs;
        r14 = r31[5];
        r18 = r14.default;
        r17 = {style: null, children: null};
        r27 = r21.text;
        r26 = [];
        r26[0] = r27;
        r27 = {color: null};
        r28 = r24.text;
        r27.color = r28;
        r26[1] = r27;
        r17.style = r26;
        if (!(!(r23 === r3))) {
          if (!(r2)) {
            r26 = "common.resume.recovering";
            r27 = Reflect.apply(r22, r1, [r26]);
          } else {
            r26 = "common.resume.stalled";
            r27 = Reflect.apply(r22, r1, [r26]);
          }
        } else {
          r26 = "common.resume.deviceOffline";
          r28 = "network";
          if (!(!(r23 === r28))) {
            r26 = "common.resume.noNetwork";
          }
          r27 = Reflect.apply(r22, r1, [r26]);
        }
        r26 = [];
        r26[0] = r27;
        r27 = null;
        if (r5) {
          r30 = r19.jsxs;
          r29 = r14.default;
          r28 = {suppressHighlighting: true, style: null, onPress: null, children: null};
          r32 = {color: null};
          r33 = r24.primary;
          r32.color = r33;
          r28.style = r32;
          r31 = make30406(r31);
          r28.onPress = r31;
          r31 = "common.resume.action";
          r32 = Reflect.apply(r22, r1, [r31]);
          r31 = [" "];
          r31[1] = r32;
          r28.children = r31;
          r27 = Reflect.apply(r30, r1, [r29, r28]);
        }
        r26[1] = r27;
        r17.children = r26;
        r18 = Reflect.apply(r25, r1, [r18, r17]);
        r17 = [];
        r17[0] = r18;
        r18 = null;
        if (r2) {
          r18 = null;
          if (!(!(r23 === r3))) {
            r18 = null;
            if (r20) {
              r20 = r19.jsx;
              r19 = r14.default;
              r14 = {style: null, children: null};
              r23 = r21.text;
              r21 = [];
              r21[0] = r23;
              r23 = {color: null};
              r24 = r24.textSecondary;
              r23.color = r24;
              r21[1] = r23;
              r14.style = r21;
              r21 = "common.resume.staleRoute";
              r21 = Reflect.apply(r22, r1, [r21]);
              r14.children = r21;
              r18 = Reflect.apply(r20, r1, [r19, r14]);
            }
          }
        }
        r14 = {children: null};
        r17[1] = r18;
        r14.children = r17;
        r13 = Reflect.apply(r16, r1, [r15, r14]);
      }
      r10.children = r13;
      r10 = Reflect.apply(r12, r1, [r11, r10]);
      r7.children = r10;
      r7 = Reflect.apply(r9, r1, [r8, r7]);
      return r7;
    }, env);
  }

  // F30403
  function make30403(env) {
    return H.capture(function fn30403() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_resumeProgress = value4.resumeProgress;
      return get_resumeProgress();
    }, env);
  }

  // F30404
  function make30404(env) {
    return H.capture(function fn30404() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_subscribeResumeProgress = value4.subscribeResumeProgress;
      const value5 = env[0];
      return get_subscribeResumeProgress(value5);
    }, env);
  }

  // F30405
  function make30405(env) {
    return H.capture(function fn30405() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r0 = r3[1];
      if (!(r0)) {
        r2 = r3[2];
        r1 = false;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r1]);
        return r0;
      }
      r2 = H.scope(env);
      r4 = globalThis;
      r5 = H.globalValue("setTimeout");
      r4 = env.p;
      r6 = r4[0];
      r4 = r4[1];
      r4 = r4[10];
      r0 = void 0;
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = r4.RESUME_BANNER_SHOW_DELAY_MS;
      r3 = make35885(r3);
      r3 = Reflect.apply(r5, r0, [r3, r4]);
      r2[0] = r3;
      r2 = make35886(r2);
      return r2;
    }, env);
  }

  // F30406 · onPress
  function make30406(env) {
    return H.capture(function onPress() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_forceResume = value4.forceResume;
      get_forceResume();
      return void 0;
    }, env);
  }

  // F35885
  function make35885(env) {
    return H.capture(function fn35885() {
      const value = env[2];
      return value(true);
    }, env);
  }

  // F35886
  function make35886(env) {
    return H.capture(function fn35886() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  return make3022(void 0);
};
