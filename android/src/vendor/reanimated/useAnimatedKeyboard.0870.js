// Metro 870 · useAnimatedKeyboard
module.exports = function(H) {
  // F871
  function make871(env) {
    return H.capture(function module870(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useAnimatedKeyboard = make7352(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const value3 = {code: "(function pnpm_useAnimatedKeyboardTs1(state,height){let[keyboardEventData]=this.__closure;keyboardEventData.state.value=state;keyboardEventData.height.value=height;})"};
      scope[3] = value3;
      const value4 = {code: "(function pnpm_useAnimatedKeyboardTs2(state,height){let[_keyboardEventData]=this.__closure;_keyboardEventData.state.value=state;_keyboardEventData.height.value=height;})"};
      scope[4] = value4;
      return void 0;
    }, env);
  }

  // F7352 · useAnimatedKeyboard
  function make7352(env) {
    return H.capture(function useAnimatedKeyboard() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r12 = arguments[0];
      r1 = void 0;
      if (!(!(r12 === r1))) {
        r12 = {isStatusBarTranslucentAndroid: void 0, isNavigationBarTranslucentAndroid: void 0};
      }
      r9 = env;
      r5 = H.scope(env);
      r5[0] = r12;
      r5[1] = r1;
      r5[2] = r1;
      r5[3] = r1;
      r6 = r9[2];
      r4 = r6.useRef;
      r2 = null;
      r4 = Reflect.apply(r4, r1, [r2]);
      r5[1] = r4;
      r7 = r6.useRef;
      r0 = -1;
      r10 = Reflect.apply(r7, r1, [r0]);
      r5[2] = r10;
      r7 = r6.useRef;
      r3 = false;
      r7 = Reflect.apply(r7, r1, [r3]);
      r5[3] = r7;
      r8 = r4.current;
      if (!(!(r8 === r2))) {
        r8 = {state: null, height: null};
        r13 = r9[0];
        r11 = r9[1];
        r14 = r11[1];
        r14 = Reflect.apply(r13, r1, [r14]);
        r15 = r14.makeMutable;
        r14 = r11[2];
        r14 = Reflect.apply(r13, r1, [r14]);
        r14 = r14.KeyboardState;
        r14 = r14.UNKNOWN;
        r14 = Reflect.apply(r15, r1, [r14]);
        r8.state = r14;
        r14 = r11[1];
        r14 = Reflect.apply(r13, r1, [r14]);
        r14 = r14.makeMutable;
        r0 = 0;
        r14 = Reflect.apply(r14, r1, [r0]);
        r8.height = r14;
        r11 = r11[1];
        r11 = Reflect.apply(r13, r1, [r11]);
        r11 = r11.subscribeForKeyboardEvents;
        r9 = r9[3];
        r13 = [];
        r13[0] = r9;
        r13[1] = r8;
        r9 = H.scope(null);
        r9[0] = r1;
        r16 = r13;
        r14 = H.begin(r16);
        r13 = r16;
        step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
        r13 = r14;
        r2 = r13 === r1;
        r13 = void 0;
        if (!(r2)) {
          r13 = r15;
        }
        r15 = void 0;
        if (!(r2)) {
          step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
          r17 = r14;
          r3 = r17 === r1;
          r15 = void 0;
          r2 = r3;
          if (!(r3)) {
            r15 = r16;
            r2 = r3;
          }
        }
        r9[0] = r15;
        if (!(r2)) {
          H.close(r14, false);
        }
        r9 = make31016(r9);
        r14 = [];
        r14[0] = r15;
        r9.__closure = r14;
        r0 = 1134865272681.0;
        r9.__workletHash = r0;
        r9.__initData = r13;
        r9 = Reflect.apply(r11, r1, [r9, r12]);
        r10.current = r9;
        r4.current = r8;
        r2 = true;
        r7.current = r2;
      }
      r7 = r6.useEffect;
      r6 = [];
      r5 = make20919(r5);
      r5 = Reflect.apply(r7, r1, [r5, r6]);
      r4 = r4.current;
      return r4;
    }, env);
  }

  // F20919
  function make20919(env) {
    return H.capture(function fn20919() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      r4 = env;
      r5 = r4[3];
      r6 = r5.current;
      r2 = false;
      if (!(!(r6 === r2))) {
        r6 = r4[1];
        r7 = r6.current;
        r2 = null;
        if (!(r7 === r2)) {
          r8 = r6.current;
          r7 = r4[2];
          r6 = env.p;
          r10 = r6[0];
          r9 = r6[1];
          r9 = r9[1];
          r2 = void 0;
          r9 = Reflect.apply(r10, r2, [r9]);
          r9 = r9.subscribeForKeyboardEvents;
          r10 = r6[4];
          r6 = [];
          r6[0] = r10;
          r6[1] = r8;
          r8 = H.scope(null);
          r8[0] = r2;
          r12 = r6;
          r10 = H.begin(r12);
          r6 = r12;
          step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
          r6 = r10;
          r1 = r6 === r2;
          r6 = void 0;
          if (!(r1)) {
            r6 = r11;
          }
          r11 = void 0;
          if (!(r1)) {
            step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
            r13 = r10;
            r3 = r13 === r2;
            r11 = void 0;
            r1 = r3;
            if (!(r3)) {
              r11 = r12;
              r1 = r3;
            }
          }
          r8[0] = r11;
          if (!(r1)) {
            H.close(r10, false);
          }
          r8 = make36198(r8);
          r10 = [];
          r10[0] = r11;
          r8.__closure = r10;
          r0 = 6834985565013.0;
          r8.__workletHash = r0;
          r8.__initData = r6;
          r6 = r4[0];
          r6 = Reflect.apply(r9, r2, [r8, r6]);
          r7.current = r6;
          r2 = true;
          r5.current = r2;
        }
      }
      r4 = make31017(r4);
      return r4;
    }, env);
  }

  // F31016 · pnpm_useAnimatedKeyboardTs1
  function make31016(env) {
    return H.capture(function pnpm_useAnimatedKeyboardTs1(arg1, arg2) {
      "use strict";
      const value = env[0];
      const get_state = value.state;
      get_state.value = arg1;
      const get_height = value.height;
      get_height.value = arg2;
      return void 0;
    }, env);
  }

  // F31017
  function make31017(env) {
    return H.capture(function fn31017() {
      "use strict";
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_unsubscribeFromKeyboardEvents = value4.unsubscribeFromKeyboardEvents;
      const value5 = env[2];
      const get_current = value5.current;
      get_unsubscribeFromKeyboardEvents(get_current);
      const value6 = env[3];
      value6.current = false;
      return void 0;
    }, env);
  }

  // F36198 · pnpm_useAnimatedKeyboardTs2
  function make36198(env) {
    return H.capture(function pnpm_useAnimatedKeyboardTs2(arg1, arg2) {
      "use strict";
      const value = env[0];
      const get_state = value.state;
      get_state.value = arg1;
      const get_height = value.height;
      get_height.value = arg2;
      return void 0;
    }, env);
  }

  return make871(void 0);
};
