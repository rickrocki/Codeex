// Metro 1089 · StartupAnimation
module.exports = function(H) {
  // F1090
  function make1090(env) {
    return H.capture(function module1089(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make8093(scope);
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
      const value9 = dependencies[5];
      const imported6 = metroRequire(value9);
      scope[5] = imported6;
      scope[6] = 400;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {overlay: null, content: null, brandLockup: null, logoMask: null, logo: null, connectionRow: null, tagline: null};
      const value11 = {zIndex: 20, elevation: 20};
      value10.overlay = value11;
      const value12 = {flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: 24};
      value10.content = value12;
      const value13 = {alignItems: "center"};
      value10.brandLockup = value13;
      const value14 = {width: 76, height: 76, borderRadius: 18, borderCurve: "continuous", overflow: "hidden"};
      value10.logoMask = value14;
      const value15 = {width: "100%", height: "100%"};
      value10.logo = value15;
      const value16 = {flexDirection: "row", alignItems: "center", gap: 16, marginTop: 36};
      value10.connectionRow = value16;
      const value17 = {marginTop: 30, fontSize: 23, fontWeight: "500", letterSpacing: 1};
      value10.tagline = value17;
      const value18 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[7] = value18;
      return void 0;
    }, env);
  }

  // F8093 · StartupAnimation
  function make8093(env) {
    return H.capture(function StartupAnimation(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, step;
      r33 = env;
      r40 = H.scope(env);
      r7 = arg1;
      r6 = r7.fadingOut;
      r40[0] = r6;
      r16 = r7.exitOpacity;
      r40[1] = r16;
      r10 = r7.touchThrough;
      r2 = void 0;
      r40[2] = r2;
      r40[3] = r2;
      r40[4] = r2;
      r40[5] = r2;
      r40[6] = r2;
      r40[7] = r2;
      r40[8] = r2;
      r40[9] = r2;
      r40[10] = r2;
      r40[11] = r2;
      r27 = r33[0];
      r25 = r33[1];
      r7 = r25[6];
      r7 = Reflect.apply(r27, r2, [r7]);
      r7 = r7.useT;
      r24 = Reflect.apply(r7, r2, []);
      r7 = r25[7];
      r7 = Reflect.apply(r27, r2, [r7]);
      r7 = r7.useTheme;
      r7 = Reflect.apply(r7, r2, []);
      r41 = r7.mode;
      r40[2] = r41;
      r30 = r7.colors;
      r7 = r25[8];
      r7 = Reflect.apply(r27, r2, [r7]);
      r8 = r7.useAppTypography;
      r23 = r33[7];
      r7 = r23.tagline;
      r26 = Reflect.apply(r8, r2, [r7]);
      r7 = r33[2];
      r9 = r7.useRef;
      r20 = r33[3];
      r8 = r20.Animated;
      r8 = r8.Value;
      r11 = void 0;
      r45 = r11;
      r44 = 0;
      r8 = Reflect.construct(r8, [r44]);
      r8 = H.isObject(r8) ? r8 : r11;
      r8 = Reflect.apply(r9, r2, [r8]);
      r37 = r8.current;
      r40[3] = r37;
      r9 = r7.useRef;
      r8 = r20.Animated;
      r8 = r8.Value;
      r11 = void 0;
      r44 = 0.9;
      r45 = r11;
      r8 = Reflect.construct(r8, [r44]);
      r8 = H.isObject(r8) ? r8 : r11;
      r8 = Reflect.apply(r9, r2, [r8]);
      r35 = r8.current;
      r40[4] = r35;
      r9 = r7.useRef;
      r8 = r20.Animated;
      r8 = r8.Value;
      r11 = void 0;
      r45 = r11;
      r44 = 0;
      r8 = Reflect.construct(r8, [r44]);
      r8 = H.isObject(r8) ? r8 : r11;
      r8 = Reflect.apply(r9, r2, [r8]);
      r29 = r8.current;
      r40[5] = r29;
      r9 = r7.useRef;
      r8 = r20.Animated;
      r8 = r8.Value;
      r11 = void 0;
      r44 = 8;
      r45 = r11;
      r8 = Reflect.construct(r8, [r44]);
      r8 = H.isObject(r8) ? r8 : r11;
      r8 = Reflect.apply(r9, r2, [r8]);
      r28 = r8.current;
      r40[6] = r28;
      r9 = r7.useRef;
      r8 = r20.Animated;
      r8 = r8.Value;
      r11 = void 0;
      r45 = r11;
      r44 = 0;
      r8 = Reflect.construct(r8, [r44]);
      r8 = H.isObject(r8) ? r8 : r11;
      r8 = Reflect.apply(r9, r2, [r8]);
      r18 = r8.current;
      r40[7] = r18;
      r9 = r7.useRef;
      r8 = r20.Animated;
      r8 = r8.Value;
      r11 = void 0;
      r45 = r11;
      r44 = 0;
      r8 = Reflect.construct(r8, [r44]);
      r8 = H.isObject(r8) ? r8 : r11;
      r8 = Reflect.apply(r9, r2, [r8]);
      r31 = r8.current;
      r40[8] = r31;
      r8 = r7.useState;
      r3 = false;
      r9 = Reflect.apply(r8, r2, [r3]);
      r11 = r9;
      r8 = H.begin(r11);
      r9 = r11;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r12 = r8;
      r3 = r12 === r2;
      r36 = void 0;
      if (!(r3)) {
        r36 = r9;
      }
      r40[9] = r36;
      r9 = void 0;
      if (!(r3)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r4 = r12 === r2;
        r9 = void 0;
        r3 = r4;
        if (!(r4)) {
          r9 = r11;
          r3 = r4;
        }
      }
      r40[10] = r9;
      if (!(r3)) {
        H.close(r8, false);
      }
      r8 = r7.useState;
      r3 = null;
      r9 = Reflect.apply(r8, r2, [r3]);
      r11 = r9;
      r8 = H.begin(r11);
      r9 = r11;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r12 = r8;
      r4 = r12 === r2;
      r42 = void 0;
      if (!(r4)) {
        r42 = r9;
      }
      r9 = void 0;
      if (!(r4)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r5 = r12 === r2;
        r9 = void 0;
        r4 = r5;
        if (!(r5)) {
          r9 = r11;
          r4 = r5;
        }
      }
      r40[11] = r9;
      if (!(r4)) {
        H.close(r8, false);
      }
      r11 = r7.useEffect;
      r9 = [];
      r9[0] = r41;
      r8 = make21211(r40);
      r8 = Reflect.apply(r11, r2, [r8, r9]);
      r11 = r7.useEffect;
      r9 = [];
      r9[0] = r36;
      r8 = make21212(r40);
      r8 = Reflect.apply(r11, r2, [r8, r9]);
      r11 = r7.useEffect;
      r9 = [];
      r9[0] = r18;
      r8 = make21213(r40);
      r8 = Reflect.apply(r11, r2, [r8, r9]);
      r11 = r7.useEffect;
      r9 = [];
      r9[0] = r37;
      r9[1] = r35;
      r9[2] = r31;
      r9[3] = r36;
      r9[4] = r29;
      r9[5] = r28;
      r8 = make21214(r40);
      r8 = Reflect.apply(r11, r2, [r8, r9]);
      r9 = r7.useEffect;
      r8 = [];
      r8[0] = r16;
      r8[1] = r6;
      r8[2] = r18;
      r7 = make21215(r40);
      r7 = Reflect.apply(r9, r2, [r7, r8]);
      r21 = r33[5];
      r8 = r21.jsxs;
      r7 = r21.Fragment;
      r9 = r25[11];
      r9 = Reflect.apply(r27, r2, [r9]);
      r11 = r9.statusBarStyleSupported;
      r9 = "android";
      r9 = Reflect.apply(r11, r2, [r9]);
      r11 = null;
      if (r9) {
        r13 = r21.jsx;
        r12 = r20.StatusBar;
        r14 = "light-content";
        r9 = "light";
        if (!(!(r41 === r9))) {
          r14 = "dark-content";
        }
        r9 = {barStyle: null};
        r9.barStyle = r14;
        r11 = Reflect.apply(r13, r2, [r12, r9]);
      }
      r9 = [];
      r9[0] = r11;
      r12 = r21.jsx;
      r11 = r20.Animated;
      r11 = r11.View;
      r13 = "auto";
      if (r10) {
        r13 = "none";
      }
      r10 = {pointerEvents: null, style: null, children: null};
      r10.pointerEvents = r13;
      r13 = r20.StyleSheet;
      r14 = r13.absoluteFill;
      r13 = [];
      r13[0] = r14;
      r14 = r23.overlay;
      r13[1] = r14;
      r14 = null;
      if (r16) {
        r15 = {opacity: null};
        r15.opacity = r16;
        r14 = r15;
      }
      r13[2] = r14;
      r10.style = r13;
      r15 = r21.jsx;
      r13 = r20.Animated;
      r14 = r13.View;
      r13 = {style: null, children: null};
      r16 = r20.StyleSheet;
      r17 = r16.absoluteFill;
      r16 = [];
      r16[0] = r17;
      r17 = {opacity: null, backgroundColor: null};
      r17.opacity = r18;
      r18 = r30.background;
      r17.backgroundColor = r18;
      r16[1] = r17;
      r13.style = r16;
      r18 = r21.jsxs;
      r16 = r20.Animated;
      r17 = r16.View;
      r16 = {style: null, children: null};
      r22 = r23.content;
      r19 = [];
      r19[0] = r22;
      r22 = {opacity: null};
      r22.opacity = r31;
      r19[1] = r22;
      r16.style = r19;
      r31 = r21.jsx;
      r19 = r20.Animated;
      r22 = r19.View;
      r19 = {style: null, children: null};
      r34 = r23.brandLockup;
      r32 = [];
      r32[0] = r34;
      r34 = {opacity: null, transform: null};
      r34.opacity = r37;
      r37 = {scale: null};
      r37.scale = r35;
      r35 = [];
      r35[0] = r37;
      r34.transform = r35;
      r32[1] = r34;
      r19.style = r32;
      r35 = r21.jsx;
      r34 = r20.View;
      r32 = {style: null, children: null};
      r37 = r23.logoMask;
      r32.style = r37;
      r39 = r21.jsx;
      r38 = r20.Image;
      if (!(r42)) {
        r37 = r25[10];
        r37 = Reflect.apply(r27, r2, [r37]);
        r37 = r37.bundledBrandLogo;
        r41 = Reflect.apply(r37, r2, [r41]);
      } else {
        r37 = {uri: null};
        r37.uri = r42;
        r41 = r37;
      }
      r37 = {source: null, style: null, resizeMode: "contain", onLoad: null, onError: null};
      r37.source = r41;
      r41 = r23.logo;
      r37.style = r41;
      r41 = make21216(r40);
      r37.onLoad = r41;
      r40 = make21217(r40);
      r37.onError = r40;
      r37 = Reflect.apply(r39, r2, [r38, r37]);
      r32.children = r37;
      r32 = Reflect.apply(r35, r2, [r34, r32]);
      r19.children = r32;
      r22 = Reflect.apply(r31, r2, [r22, r19]);
      r19 = [];
      r19[0] = r22;
      r32 = r21.jsx;
      r31 = r20.View;
      r22 = {style: null, children: null};
      r34 = r23.connectionRow;
      r22.style = r34;
      r35 = r21.jsx;
      r33 = r33[4];
      r34 = r33.default;
      r33 = {color: null, active: null};
      r37 = r30.text;
      r33.color = r37;
      if (r36) {
        r36 = !r6;
      }
      r6 = {children: null};
      r33.active = r36;
      r33 = Reflect.apply(r35, r2, [r34, r33]);
      r22.children = r33;
      r22 = Reflect.apply(r32, r2, [r31, r22]);
      r19[1] = r22;
      r22 = r21.jsx;
      r20 = r20.Animated;
      r21 = r20.Text;
      r20 = {numberOfLines: 1, style: null, children: null};
      r25 = r25[8];
      r25 = Reflect.apply(r27, r2, [r25]);
      r25 = r25.withAppTypography;
      r27 = r23.tagline;
      r23 = [];
      r23[0] = r27;
      r27 = {color: null, opacity: null, transform: null};
      r30 = r30.textSecondary;
      r27.color = r30;
      r27.opacity = r29;
      r29 = {translateY: null};
      r29.translateY = r28;
      r28 = [];
      r28[0] = r29;
      r27.transform = r28;
      r23[1] = r27;
      r23 = Reflect.apply(r25, r2, [r23, r26]);
      r20.style = r23;
      r23 = "chat.hero.headline";
      r23 = Reflect.apply(r24, r2, [r23]);
      r20.children = r23;
      r20 = Reflect.apply(r22, r2, [r21, r20]);
      r19[2] = r20;
      r16.children = r19;
      r16 = Reflect.apply(r18, r2, [r17, r16]);
      r13.children = r16;
      r13 = Reflect.apply(r15, r2, [r14, r13]);
      r10.children = r13;
      r10 = Reflect.apply(r12, r2, [r11, r10]);
      r9[1] = r10;
      r6.children = r9;
      r6 = Reflect.apply(r8, r2, [r7, r6]);
      return r6;
    }, env);
  }

  // F21211
  function make21211(env) {
    return H.capture(function fn21211() {
      const scope = H.scope(env);
      scope[0] = false;
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[9];
      const value4 = value(value3);
      const get_getCurrentOtaAssetUri = value4.getCurrentOtaAssetUri;
      const value5 = value2[10];
      const value6 = value(value5);
      const get_otaBrandLogoPath = value6.otaBrandLogoPath;
      const value7 = env[2];
      const value8 = get_otaBrandLogoPath(value7);
      const value9 = get_getCurrentOtaAssetUri(value8);
      const get_then = value9.then;
      const value10 = make31097(scope);
      Reflect.apply(get_then, value9, [value10]);
      return make31098(scope);
    }, env);
  }

  // F21212
  function make21212(env) {
    return H.capture(function fn21212() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = r3[9];
      if (!(r2)) {
        r2 = H.scope(env);
        r4 = globalThis;
        r4 = H.globalValue("setTimeout");
        r5 = env.p;
        r1 = r5[6];
        r0 = void 0;
        r3 = make31099(r3);
        r3 = Reflect.apply(r4, r0, [r3, r1]);
        r2[0] = r3;
        r2 = make31100(r2);
        return r2;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21213
  function make21213(env) {
    return H.capture(function fn21213() {
      const scope = H.scope(null);
      const get_p = env.p;
      const value = get_p[3];
      const get_Animated = value.Animated;
      const get_timing = get_Animated.timing;
      const value2 = env[7];
      const value3 = {toValue: 1, duration: 220, easing: null, useNativeDriver: true};
      const get_Easing = value.Easing;
      const get_out = get_Easing.out;
      const get_Easing2 = value.Easing;
      const get_quad = get_Easing2.quad;
      const value4 = Reflect.apply(get_out, get_Easing, [get_quad]);
      value3.easing = value4;
      const value5 = Reflect.apply(get_timing, get_Animated, [value2, value3]);
      scope[0] = value5;
      const get_start = value5.start;
      Reflect.apply(get_start, value5, []);
      return make31101(scope);
    }, env);
  }

  // F21214
  function make21214(env) {
    return H.capture(function fn21214() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
      r15 = env;
      r2 = r15[9];
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r2 = H.scope(null);
      r3 = env.p;
      r6 = r3[3];
      r5 = r6.Animated;
      r4 = r5.sequence;
      r8 = r6.Animated;
      r7 = r8.parallel;
      r11 = r6.Animated;
      r10 = r11.timing;
      r9 = r15[8];
      r3 = {toValue: 1, duration: 220, easing: null, useNativeDriver: true};
      r14 = r6.Easing;
      r13 = r14.out;
      r12 = r6.Easing;
      r12 = r12.quad;
      r12 = Reflect.apply(r13, r14, [r12]);
      r3.easing = r12;
      r9 = Reflect.apply(r10, r11, [r9, r3]);
      r3 = [];
      r3[0] = r9;
      r11 = r6.Animated;
      r10 = r11.parallel;
      r14 = r6.Animated;
      r13 = r14.timing;
      r12 = r15[3];
      r9 = {toValue: 1, duration: 320, easing: null, useNativeDriver: true};
      r18 = r6.Easing;
      r17 = r18.out;
      r16 = r6.Easing;
      r16 = r16.quad;
      r16 = Reflect.apply(r17, r18, [r16]);
      r9.easing = r16;
      r12 = Reflect.apply(r13, r14, [r12, r9]);
      r9 = [];
      r9[0] = r12;
      r16 = r6.Animated;
      r14 = r16.timing;
      r13 = r15[4];
      r12 = {toValue: 1, duration: 380, easing: null, useNativeDriver: true};
      r19 = r6.Easing;
      r18 = r19.out;
      r17 = r6.Easing;
      r17 = r17.cubic;
      r17 = Reflect.apply(r18, r19, [r17]);
      r12.easing = r17;
      r12 = Reflect.apply(r14, r16, [r13, r12]);
      r9[1] = r12;
      r9 = Reflect.apply(r10, r11, [r9]);
      r3[1] = r9;
      r11 = r6.Animated;
      r10 = r11.sequence;
      r12 = r6.Animated;
      r9 = r12.delay;
      r0 = 240;
      r12 = Reflect.apply(r9, r12, [r0]);
      r9 = [];
      r9[0] = r12;
      r14 = r6.Animated;
      r13 = r14.parallel;
      r18 = r6.Animated;
      r17 = r18.timing;
      r16 = r15[5];
      r12 = {toValue: 1, duration: 250, easing: null, useNativeDriver: true};
      r21 = r6.Easing;
      r20 = r21.out;
      r19 = r6.Easing;
      r19 = r19.quad;
      r19 = Reflect.apply(r20, r21, [r19]);
      r12.easing = r19;
      r16 = Reflect.apply(r17, r18, [r16, r12]);
      r12 = [];
      r12[0] = r16;
      r18 = r6.Animated;
      r17 = r18.timing;
      r16 = r15[6];
      r15 = {toValue: 0, duration: 250, easing: null, useNativeDriver: true};
      r21 = r6.Easing;
      r20 = r21.out;
      r19 = r6.Easing;
      r19 = r19.quad;
      r19 = Reflect.apply(r20, r21, [r19]);
      r15.easing = r19;
      r15 = Reflect.apply(r17, r18, [r16, r15]);
      r12[1] = r15;
      r12 = Reflect.apply(r13, r14, [r12]);
      r9[1] = r12;
      r9 = Reflect.apply(r10, r11, [r9]);
      r3[2] = r9;
      r7 = Reflect.apply(r7, r8, [r3]);
      r3 = [];
      r3[0] = r7;
      r7 = r6.Animated;
      r6 = r7.delay;
      r0 = 60;
      r6 = Reflect.apply(r6, r7, [r0]);
      r3[1] = r6;
      r4 = Reflect.apply(r4, r5, [r3]);
      r2[0] = r4;
      r3 = r4.start;
      r3 = Reflect.apply(r3, r4, []);
      r2 = make31102(r2);
      return r2;
    }, env);
  }

  // F21215
  function make21215(env) {
    return H.capture(function fn21215() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r1 = r2[0];
      if (!(r1)) {
        r0 = void 0;
        return r0;
      }
      r1 = r2[1];
      if (!(r1)) {
        r1 = H.scope(null);
        r3 = env.p;
        r6 = r3[3];
        r5 = r6.Animated;
        r4 = r5.timing;
        r3 = r2[7];
        r2 = {toValue: 0, duration: 200, easing: null, useNativeDriver: true};
        r8 = r6.Easing;
        r7 = r8.in;
        r6 = r6.Easing;
        r6 = r6.quad;
        r6 = Reflect.apply(r7, r8, [r6]);
        r2.easing = r6;
        r3 = Reflect.apply(r4, r5, [r3, r2]);
        r1[0] = r3;
        r2 = r3.start;
        r2 = Reflect.apply(r2, r3, []);
        r1 = make31103(r1);
        return r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21216 · onLoad
  function make21216(env) {
    return H.capture(function onLoad() {
      const value = env[10];
      return value(true);
    }, env);
  }

  // F21217 · onError
  function make21217(env) {
    return H.capture(function onError() {
      const value = env[10];
      return value(true);
    }, env);
  }

  // F31097
  function make31097(env) {
    return H.capture(function fn31097(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r0 = r1[0];
      if (!(r0)) {
        r2 = arg1;
        r1 = env.p;
        r1 = r1[11];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31098
  function make31098(env) {
    return H.capture(function fn31098() {
      env[0] = true;
      return void 0;
    }, env);
  }

  // F31099
  function make31099(env) {
    return H.capture(function fn31099() {
      const value = env[10];
      return value(true);
    }, env);
  }

  // F31100
  function make31100(env) {
    return H.capture(function fn31100() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F31101
  function make31101(env) {
    return H.capture(function fn31101() {
      const value = env[0];
      const get_stop = value.stop;
      return Reflect.apply(get_stop, value, []);
    }, env);
  }

  // F31102
  function make31102(env) {
    return H.capture(function fn31102() {
      const value = env[0];
      const get_stop = value.stop;
      return Reflect.apply(get_stop, value, []);
    }, env);
  }

  // F31103
  function make31103(env) {
    return H.capture(function fn31103() {
      const value = env[0];
      const get_stop = value.stop;
      return Reflect.apply(get_stop, value, []);
    }, env);
  }

  return make1090(void 0);
};
