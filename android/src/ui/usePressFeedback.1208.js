// Metro 1208 · usePressFeedback
module.exports = function(H) {
  // F1209
  function make1209(env) {
    return H.capture(function module1208(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PRESS_FEEDBACK_DURATION = void 0;
      exports.PRESS_FEEDBACK_SCALE = void 0;
      exports.usePressFeedback = make9239(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const get_97 = 0.97;
      exports.PRESS_FEEDBACK_SCALE = get_97;
      scope[3] = get_97;
      exports.PRESS_FEEDBACK_DURATION = 120;
      scope[4] = 120;
      const value3 = {code: "(function usePressFeedbackTs1(){let[transform,scale]=this.__closure;return{transform:[...(Array.isArray(transform)?transform:[]),{scale:scale.value}]};})"};
      scope[5] = value3;
      return void 0;
    }, env);
  }

  // F9239 · usePressFeedback
  function make9239(env) {
    return H.capture(function usePressFeedback() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      r7 = arguments[0];
      r1 = void 0;
      if (!(!(r7 === r1))) {
        r7 = {};
      }
      r15 = r7.disabled;
      if (!(!(r15 === r1))) {
        r15 = false;
      }
      r4 = H.scope(env);
      r4[0] = r15;
      r19 = r7.haptic;
      if (!(!(r19 === r1))) {
        r19 = "tick";
      }
      r9 = env;
      r4[1] = r19;
      r18 = r7.active;
      r4[2] = r18;
      r5 = r7.transform;
      r6 = r7.pressDuration;
      if (!(!(r6 === r1))) {
        r6 = r9[4];
      }
      r4[3] = r6;
      r7 = r7.releaseDuration;
      r4[4] = r7;
      r4[5] = r1;
      r4[6] = r1;
      r4[7] = r1;
      r4[8] = r1;
      r4[9] = r1;
      r4[10] = r1;
      r4[11] = r1;
      r11 = r9[0];
      r8 = r9[1];
      r10 = r8[1];
      r10 = Reflect.apply(r11, r1, [r10]);
      r10 = r10.useReduceMotionPreference;
      r13 = Reflect.apply(r10, r1, []);
      r4[5] = r13;
      r10 = r8[2];
      r10 = Reflect.apply(r11, r1, [r10]);
      r10 = r10.useSharedValue;
      r0 = 1;
      r10 = Reflect.apply(r10, r1, [r0]);
      r4[6] = r10;
      r12 = r9[2];
      r14 = r12.useRef;
      r2 = false;
      r14 = Reflect.apply(r14, r1, [r2]);
      r4[7] = r14;
      r14 = r12.useRef;
      r14 = Reflect.apply(r14, r1, [r2]);
      r4[8] = r14;
      r8 = r8[2];
      r8 = Reflect.apply(r11, r1, [r8]);
      r8 = r8.useAnimatedStyle;
      r11 = r9[5];
      r9 = [];
      r9[0] = r11;
      r9[1] = r5;
      r9[2] = r10;
      r5 = H.scope(null);
      r5[0] = r1;
      r5[1] = r1;
      r17 = r9;
      r11 = H.begin(r17);
      r9 = r17;
      step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
      r9 = r11;
      r2 = r9 === r1;
      r9 = void 0;
      if (!(r2)) {
        r9 = r14;
      }
      r16 = void 0;
      if (!(r2)) {
        r14 = r17;
        step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
        r20 = r11;
        r3 = r20 === r1;
        r16 = void 0;
        r2 = r3;
        if (!(r3)) {
          r16 = r14;
          r2 = r3;
        }
      }
      r5[0] = r16;
      r14 = void 0;
      if (!(r2)) {
        step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
        r20 = r11;
        r3 = r20 === r1;
        r14 = void 0;
        r2 = r3;
        if (!(r3)) {
          r14 = r17;
          r2 = r3;
        }
      }
      r5[1] = r14;
      if (!(r2)) {
        H.close(r11, false);
      }
      r5 = make31366(r5);
      r11 = [];
      r11[0] = r16;
      r11[1] = r14;
      r5.__closure = r11;
      r0 = 1838676148239.0;
      r5.__workletHash = r0;
      r5.__initData = r9;
      r11 = Reflect.apply(r8, r1, [r5]);
      r9 = r12.useCallback;
      r8 = [];
      r8[0] = r10;
      r5 = make21906(r4);
      r14 = Reflect.apply(r9, r1, [r5, r8]);
      r4[9] = r14;
      r9 = r12.useCallback;
      r8 = [];
      r8[0] = r14;
      r5 = make21907(r4);
      r5 = Reflect.apply(r9, r1, [r5, r8]);
      r4[10] = r5;
      r9 = r12.useCallback;
      r8 = [];
      r8[0] = r18;
      r8[1] = r15;
      r8[2] = r19;
      r8[3] = r6;
      r8[4] = r13;
      r8[5] = r7;
      r8[6] = r10;
      r6 = make21908(r4);
      r9 = Reflect.apply(r9, r1, [r6, r8]);
      r16 = r12.useCallback;
      r8 = [];
      r8[0] = r13;
      r8[1] = r7;
      r8[2] = r10;
      r6 = make21909(r4);
      r8 = Reflect.apply(r16, r1, [r6, r8]);
      r4[11] = r8;
      r17 = r12.useCallback;
      r16 = [];
      r16[0] = r5;
      r6 = make21910(r4);
      r6 = Reflect.apply(r17, r1, [r6, r16]);
      r17 = r12.useCallback;
      r16 = [];
      r16[0] = r18;
      r16[1] = r15;
      r16[2] = r19;
      r16[3] = r8;
      r16[4] = r7;
      r7 = make21911(r4);
      r7 = Reflect.apply(r17, r1, [r7, r16]);
      r17 = r12.useEffect;
      r16 = [];
      r16[0] = r18;
      r16[1] = r5;
      r16[2] = r15;
      r15 = make21912(r4);
      r15 = Reflect.apply(r17, r1, [r15, r16]);
      r16 = r12.useEffect;
      r15 = [];
      r15[0] = r13;
      r15[1] = r14;
      r13 = make21913(r4);
      r13 = Reflect.apply(r16, r1, [r13, r15]);
      r13 = r12.useEffect;
      r12 = [];
      r12[0] = r14;
      r4 = make21914(r4);
      r4 = Reflect.apply(r13, r1, [r4, r12]);
      r4 = {animatedStyle: null, scale: null, onPressIn: null, onPressOut: null, onPress: null, onLongPress: null, cancel: null};
      r4.animatedStyle = r11;
      r4.scale = r10;
      r4.onPressIn = r9;
      r4.onPressOut = r8;
      r4.onPress = r7;
      r4.onLongPress = r6;
      r4.cancel = r5;
      return r4;
    }, env);
  }

  // F21906
  function make21906(env) {
    return H.capture(function fn21906() {
      const value = env[8];
      value.current = false;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[2];
      const value5 = value2(value4);
      const get_cancelAnimation = value5.cancelAnimation;
      const value6 = env[6];
      get_cancelAnimation(value6);
      value6.value = 1;
      return void 0;
    }, env);
  }

  // F21907
  function make21907(env) {
    return H.capture(function fn21907() {
      const value = env[7];
      value.current = true;
      const value2 = env[9];
      value2();
      return void 0;
    }, env);
  }

  // F21908
  function make21908(env) {
    return H.capture(function fn21908() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = env;
      r2 = r6[7];
      r1 = false;
      r2.current = r1;
      r2 = r6[0];
      if (!(r2)) {
        r2 = r6[2];
        if (!(r2 === r1)) {
          r2 = r6[8];
          r0 = true;
          r2.current = r0;
          r3 = r6[1];
          if (!(r3 === r1)) {
            r2 = env.p;
            r4 = r2[0];
            r2 = r2[1];
            r2 = r2[3];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2.prepareHaptic;
            r2 = Reflect.apply(r2, r0, [r3]);
          }
          r2 = r6[5];
          if (!(!(r2 === r1))) {
            r2 = r6[4];
            r0 = void 0;
            if (!(r2 === r0)) {
              r2 = env.p;
              r3 = r2[0];
              r2 = r2[1];
              r2 = r2[2];
              r2 = Reflect.apply(r3, r0, [r2]);
              r3 = r2.cancelAnimation;
              r2 = r6[6];
              r2 = Reflect.apply(r3, r0, [r2]);
            }
            r3 = r6[6];
            r5 = env.p;
            r4 = r5[0];
            r2 = r5[1];
            r2 = r2[2];
            r2 = Reflect.apply(r4, r0, [r2]);
            r4 = r2.withTiming;
            r1 = r5[3];
            r2 = {duration: null, easing: null};
            r6 = r6[3];
            r2.duration = r6;
            r7 = r5[0];
            r6 = r5[1];
            r6 = r6[2];
            r6 = Reflect.apply(r7, r0, [r6]);
            r7 = r6.Easing;
            r6 = r7.out;
            r8 = r5[0];
            r5 = r5[1];
            r5 = r5[2];
            r5 = Reflect.apply(r8, r0, [r5]);
            r5 = r5.Easing;
            r5 = r5.quad;
            r5 = Reflect.apply(r6, r7, [r5]);
            r2.easing = r5;
            r2 = Reflect.apply(r4, r0, [r1, r2]);
            r3.value = r2;
          }
          r1 = void 0;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F21909
  function make21909(env) {
    return H.capture(function fn21909() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = env;
      r8 = r3[4];
      r1 = void 0;
      if (!(r8 === r1)) {
        r4 = r3[8];
        r4 = r4.current;
        if (!(r4)) {
          return r1;
        }
      }
      r4 = r3[8];
      r2 = false;
      r4.current = r2;
      r4 = r3[6];
      r5 = r3[5];
      r0 = 1;
      r3 = r0;
      if (!(!(r5 === r2))) {
        if (!(r8 === r1)) {
          r7 = env.p;
          r6 = r7[0];
          r5 = r7[1];
          r5 = r5[2];
          r5 = Reflect.apply(r6, r1, [r5]);
          r6 = r5.withTiming;
          r5 = {duration: null, easing: null};
          r5.duration = r8;
          r9 = r7[0];
          r8 = r7[1];
          r8 = r8[2];
          r8 = Reflect.apply(r9, r1, [r8]);
          r9 = r8.Easing;
          r8 = r9.out;
          r10 = r7[0];
          r7 = r7[1];
          r7 = r7[2];
          r7 = Reflect.apply(r10, r1, [r7]);
          r7 = r7.Easing;
          r7 = r7.quad;
          r7 = Reflect.apply(r8, r9, [r7]);
          r5.easing = r7;
          r5 = Reflect.apply(r6, r1, [r0, r5]);
        } else {
          r6 = env.p;
          r8 = r6[0];
          r7 = r6[1];
          r7 = r7[2];
          r7 = Reflect.apply(r8, r1, [r7]);
          r7 = r7.withSpring;
          r8 = r6[0];
          r6 = r6[1];
          r6 = r6[4];
          r6 = Reflect.apply(r8, r1, [r6]);
          r6 = r6.SPRING;
          r6 = r6.control;
          r5 = Reflect.apply(r7, r1, [r0, r6]);
        }
        r3 = r5;
      }
      r4.value = r3;
      return r1;
    }, env);
  }

  // F21910
  function make21910(env) {
    return H.capture(function fn21910() {
      const value = env[10];
      value();
      return void 0;
    }, env);
  }

  // F21911
  function make21911(env) {
    return H.capture(function fn21911() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[4];
      r0 = void 0;
      if (!(r2 === r0)) {
        r2 = r3[11];
        r2 = Reflect.apply(r2, r0, []);
      }
      r2 = r3[7];
      r4 = r2.current;
      if (!(r4)) {
        r4 = r3[0];
        if (!(r4)) {
          r4 = r3[2];
          r1 = false;
          if (!(r4 === r1)) {
            r4 = r3[1];
            if (!(r4 === r1)) {
              r3 = env.p;
              r5 = r3[0];
              r3 = r3[1];
              r3 = r3[3];
              r3 = Reflect.apply(r5, r0, [r3]);
              r3 = r3.playHaptic;
              r3 = Reflect.apply(r3, r0, [r4]);
            }
          }
        }
        return r0;
      }
      r1 = false;
      r2.current = r1;
      return r0;
    }, env);
  }

  // F21912
  function make21912(env) {
    return H.capture(function fn21912() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[0];
            if (r2) { block = 32; continue; }
            r2 = r1[2];
            r0 = false;
            if (r2 === r0) { block = 32; continue; }
            r2 = r1[7];
            r2.current = r0;
            block = 42; continue;
          case 32:
            r1 = r1[10];
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, []);
          case 42:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F21913
  function make21913(env) {
    return H.capture(function fn21913() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r1 = env;
      r2 = r1[5];
      r0 = false;
      if (!(r2 === r0)) {
        r1 = r1[9];
        r0 = void 0;
        r1 = Reflect.apply(r1, r0, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F21914
  function make21914(env) {
    return H.capture(function fn21914() {
      return env[9];
    }, env);
  }

  // F31366 · usePressFeedbackTs1
  function make31366(env) {
    return H.capture(function usePressFeedbackTs1() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r1 = globalThis;
      r3 = H.globalValue("Array");
      r1 = r3.isArray;
      r2 = r4[0];
      r1 = Reflect.apply(r1, r3, [r2]);
      r3 = r2;
      if (!(r1)) {
        r3 = [];
      }
      r1 = {transform: null};
      r2 = [];
      r5 = 0;
      r7 = r2;
      r6 = r3;
      r0 = H.append(r7, r6, r5);
      r3 = {scale: null};
      r4 = r4[1];
      r4 = r4.value;
      r3.scale = r4;
      H.own(r2, r0, r3, true);
      r1.transform = r2;
      return r1;
    }, env);
  }

  return make1209(void 0);
};
