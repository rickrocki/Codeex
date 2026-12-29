// Metro 2699 · OlderHistoryLoader
module.exports = function(H) {
  // F2700
  function make2700(env) {
    return H.capture(function module2699(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.OlderHistoryLoader = make17968(scope);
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
      scope[6] = 150;
      scope[7] = 340;
      scope[8] = 140;
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value10 = {row: null, retryHit: null, retryText: null};
      const value11 = {height: 44, alignItems: "center", justifyContent: "center"};
      value10.row = value11;
      const value12 = {height: 44, alignItems: "center", justifyContent: "center", alignSelf: "stretch"};
      value10.retryHit = value12;
      const value13 = {fontSize: 13};
      value10.retryText = value13;
      const value14 = Reflect.apply(get_create, get_StyleSheet, [value10]);
      scope[9] = value14;
      return void 0;
    }, env);
  }

  // F17968 · OlderHistoryLoader
  function make17968(env) {
    return H.capture(function OlderHistoryLoader(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.scope(env);
            r6 = arg1;
            r11 = r6.visible;
            r5[0] = r11;
            r4 = r6.failed;
            r1 = void 0;
            if (!(r4 === r1)) { block = 29; continue; }
            r4 = false;
          case 29:
            r10 = env;
            r12 = r6.onRetry;
            r5[1] = r1;
            r5[2] = r1;
            r5[3] = r1;
            r5[4] = r1;
            r5[5] = r1;
            r7 = r10[0];
            r6 = r10[1];
            r8 = r6[6];
            r8 = Reflect.apply(r7, r1, [r8]);
            r8 = r8.useTheme;
            r8 = Reflect.apply(r8, r1, []);
            r17 = r8.colors;
            r6 = r6[7];
            r6 = Reflect.apply(r7, r1, [r6]);
            r6 = r6.useT;
            r14 = Reflect.apply(r6, r1, []);
            r6 = r10[2];
            r7 = r6.useState;
            r2 = false;
            r8 = Reflect.apply(r7, r1, [r2]);
            r13 = r8;
            r7 = H.begin(r13);
            r8 = r13;
            step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
            r9 = r7;
            r2 = r9 === r1;
            r9 = void 0;
            if (r2) { block = 151; continue; }
            r9 = r8;
          case 151:
            r5[1] = r9;
            r8 = void 0;
            if (r2) { block = 185; continue; }
            step = H.next(r7); if (step) { r13 = step.value; } else { r7 = r13 = void 0; };
            r15 = r7;
            r3 = r15 === r1;
            r8 = void 0;
            r2 = r3;
            if (r3) { block = 185; continue; }
            r8 = r13;
            r2 = r3;
          case 185:
            r5[2] = r8;
            if (r2) { block = 195; continue; }
            H.close(r7, false);
          case 195:
            r13 = r6.useRef;
            r7 = r10[3];
            r8 = r7.Animated;
            r8 = r8.Value;
            r15 = void 0;
            r0 = 0;
            r22 = r15;
            r21 = 0;
            r8 = Reflect.construct(r8, [r21]);
            r8 = H.isObject(r8) ? r8 : r15;
            r8 = Reflect.apply(r13, r1, [r8]);
            r18 = r8.current;
            r5[3] = r18;
            r8 = r6.useRef;
            r8 = Reflect.apply(r8, r1, [r0]);
            r5[4] = r8;
            r8 = r6.useRef;
            r8 = Reflect.apply(r8, r1, [r11]);
            r5[5] = r8;
            r8.current = r11;
            r8 = r6.useEffect;
            r6 = [];
            r6[0] = r11;
            r6[1] = r9;
            r6[2] = r18;
            r5 = make28482(r5);
            r5 = Reflect.apply(r8, r1, [r5, r6]);
            if (!r4) { block = 324; continue; }
            if (r12) { block = 473; continue; }
          case 324:
            r15 = r10[5];
            r6 = r15.jsx;
            r5 = r7.View;
            r4 = {style: null, children: null};
            r8 = r10[9];
            r8 = r8.row;
            r4.style = r8;
            r8 = null;
            if (!r9) { block = 461; continue; }
            r13 = r15.jsx;
            r9 = r7.Animated;
            r11 = r9.View;
            r9 = {style: null, accessibilityRole: "progressbar", accessibilityLabel: null, children: null};
            r16 = {opacity: null};
            r16.opacity = r18;
            r9.style = r16;
            r16 = "chat.stream.loadingOlder";
            r16 = Reflect.apply(r14, r1, [r16]);
            r9.accessibilityLabel = r16;
            r18 = r15.jsx;
            r16 = r7.ActivityIndicator;
            r15 = {size: "small", color: null};
            r19 = r17.textSecondary;
            r15.color = r19;
            r15 = Reflect.apply(r18, r1, [r16, r15]);
            r9.children = r15;
            r8 = Reflect.apply(r13, r1, [r11, r9]);
          case 461:
            r4.children = r8;
            r4 = Reflect.apply(r6, r1, [r5, r4]);
            return r4;
          case 473:
            r11 = r10[5];
            r6 = r11.jsx;
            r5 = r7.View;
            r4 = {style: null, children: null};
            r15 = r10[9];
            r8 = r15.row;
            r4.style = r8;
            r9 = r11.jsx;
            r8 = r7.Pressable;
            r7 = {onPress: null, accessibilityRole: "button", accessibilityLabel: null, hitSlop: 8, style: null, children: null};
            r7.onPress = r12;
            r13 = "chat.stream.olderFailed";
            r12 = Reflect.apply(r14, r1, [r13]);
            r7.accessibilityLabel = r12;
            r12 = r15.retryHit;
            r7.style = r12;
            r12 = r11.jsx;
            r10 = r10[4];
            r11 = r10.default;
            r10 = {style: null, numberOfLines: 1, children: null};
            r16 = r15.retryText;
            r15 = [];
            r15[0] = r16;
            r16 = {color: null};
            r17 = r17.textSecondary;
            r16.color = r17;
            r15[1] = r16;
            r10.style = r15;
            r13 = Reflect.apply(r14, r1, [r13]);
            r10.children = r13;
            r10 = Reflect.apply(r12, r1, [r11, r10]);
            r7.children = r10;
            r7 = Reflect.apply(r9, r1, [r8, r7]);
            r4.children = r7;
            r4 = Reflect.apply(r6, r1, [r5, r4]);
            return r4;
        }
      }
    }, env);
  }

  // F28482
  function make28482(env) {
    return H.capture(function fn28482() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r5 = H.scope(env);
      r7 = r4[0];
      r6 = r4[1];
      if (!(r7)) {
        if (!(r6)) {
          r2 = void 0;
          return r2;
        }
        r7 = globalThis;
        r9 = H.globalValue("Math");
        r8 = r9.max;
        r10 = env.p;
        r2 = r10[7];
        r11 = H.globalValue("Date");
        r10 = r11.now;
        r11 = Reflect.apply(r10, r11, []);
        r10 = r4[4];
        r10 = r10.current;
        r10 = r11 - r10;
        r0 = r2 - r10;
        r1 = 0;
        r9 = Reflect.apply(r8, r9, [r1, r0]);
        r8 = H.globalValue("setTimeout");
        r2 = void 0;
        r7 = make34821(r4);
        r7 = Reflect.apply(r8, r2, [r7, r9]);
        r5[1] = r7;
        r7 = make34822(r5);
        return r7;
      }
      if (!(r6)) {
        r6 = globalThis;
        r7 = H.globalValue("setTimeout");
        r6 = env.p;
        r3 = r6[6];
        r2 = void 0;
        r6 = make34819(r4);
        r6 = Reflect.apply(r7, r2, [r6, r3]);
        r5[0] = r6;
        r5 = make34820(r5);
        return r5;
      }
      r7 = r4[3];
      r4 = r7.stopAnimation;
      r4 = Reflect.apply(r4, r7, []);
      r8 = env.p;
      r4 = r8[3];
      r6 = r4.Animated;
      r5 = r6.timing;
      r4 = {toValue: 1, duration: null, useNativeDriver: true};
      r2 = r8[8];
      r4.duration = r2;
      r5 = Reflect.apply(r5, r6, [r7, r4]);
      r4 = r5.start;
      r4 = Reflect.apply(r4, r5, []);
      r2 = void 0;
      return r2;
    }, env);
  }

  // F34819
  function make34819(env) {
    return H.capture(function fn34819() {
      const value = env[4];
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value2 = Reflect.apply(get_now, global_Date, []);
      value.current = value2;
      const value3 = env[3];
      const get_setValue = value3.setValue;
      Reflect.apply(get_setValue, value3, [0]);
      const value4 = env[2];
      value4(true);
      const get_p = env.p;
      const value5 = get_p[3];
      const get_Animated = value5.Animated;
      const get_timing = get_Animated.timing;
      const value6 = {toValue: 1, duration: null, useNativeDriver: true};
      const value7 = get_p[8];
      value6.duration = value7;
      const value8 = Reflect.apply(get_timing, get_Animated, [value3, value6]);
      const get_start = value8.start;
      Reflect.apply(get_start, value8, []);
      return void 0;
    }, env);
  }

  // F34820
  function make34820(env) {
    return H.capture(function fn34820() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[0];
      return global_clearTimeout(value);
    }, env);
  }

  // F34821
  function make34821(env) {
    return H.capture(function fn34821() {
      const get_p = env.p;
      const value = get_p[3];
      const get_Animated = value.Animated;
      const get_timing = get_Animated.timing;
      const value2 = env[3];
      const value3 = {toValue: 0, duration: null, useNativeDriver: true};
      const value4 = get_p[8];
      value3.duration = value4;
      const value5 = Reflect.apply(get_timing, get_Animated, [value2, value3]);
      const get_start = value5.start;
      const value6 = make37753(env);
      Reflect.apply(get_start, value5, [value6]);
      return void 0;
    }, env);
  }

  // F34822
  function make34822(env) {
    return H.capture(function fn34822() {
      const global_clearTimeout = H.globalValue("clearTimeout");
      const value = env[1];
      return global_clearTimeout(value);
    }, env);
  }

  // F37753
  function make37753(env) {
    return H.capture(function fn37753(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r2 = r2.finished;
      if (r2) {
        r2 = env;
        r3 = r2[5];
        r3 = r3.current;
        if (!(r3)) {
          r2 = r2[2];
          r1 = false;
          r0 = void 0;
          r2 = Reflect.apply(r2, r0, [r1]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2700(void 0);
};
