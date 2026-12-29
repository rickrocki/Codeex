// Metro 624 · assertEasingIsWorklet
module.exports = function(H) {
  // F625
  function make625(env) {
    return H.capture(function module624(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      r6 = H.scope(env);
      r7 = metroRequire;
      r6[0] = r7;
      r5 = exports;
      r4 = dependencies;
      r6[1] = r4;
      r8 = globalThis;
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = "__esModule";
      r9 = {value: true};
      r9 = Reflect.apply(r11, r12, [r5, r10, r9]);
      r2 = void 0;
      r5.assertEasingIsWorklet = r2;
      r5.cancelAnimation = r2;
      r5.defineAnimation = r2;
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = {enumerable: true, get: null};
      r9 = make6123(r6);
      r10.get = r9;
      r9 = "getReduceMotionForAnimation";
      r9 = Reflect.apply(r11, r12, [r5, r9, r10]);
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = {enumerable: true, get: null};
      r9 = make6124(r6);
      r10.get = r9;
      r9 = "getReduceMotionFromConfig";
      r9 = Reflect.apply(r11, r12, [r5, r9, r10]);
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = {enumerable: true, get: null};
      r9 = make6125(r6);
      r10.get = r9;
      r9 = "initialUpdaterRun";
      r9 = Reflect.apply(r11, r12, [r5, r9, r10]);
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = {enumerable: true, get: null};
      r9 = make6126(r6);
      r10.get = r9;
      r9 = "isValidLayoutAnimationProp";
      r9 = Reflect.apply(r11, r12, [r5, r9, r10]);
      r10 = H.globalValue("Object");
      r9 = r10.defineProperty;
      r8 = {enumerable: true, get: null};
      r6 = make6127(r6);
      r8.get = r6;
      r6 = "recognizePrefixSuffix";
      r6 = Reflect.apply(r9, r10, [r5, r6, r8]);
      r6 = r4[1];
      r6 = Reflect.apply(r7, r2, [r6]);
      r9 = r6.setSerializableMapping;
      r6 = r4[0];
      r6 = Reflect.apply(r7, r2, [r6]);
      r8 = r6.IN_STYLE_UPDATER;
      r6 = {current: false};
      r6 = Reflect.apply(r9, r2, [r8, r6]);
      r8 = [];
      r6 = {code: "(function assertEasingIsWorklet_Pnpm_utilNativeTs1(easing){let[RuntimeKind,isWorkletFunction]=this.__closure;if(globalThis.__RUNTIME_KIND!==RuntimeKind.ReactNative){return;}if(easing!==null&&easing!==void 0&&easing.factory){return;}if(!isWorkletFunction(easing)){throw new Error('[Reanimated] The easing function is not a worklet. Please make sure you import `Easing` from react-native-reanimated.');}})"};
      r8[0] = r6;
      r6 = r4[1];
      r6 = Reflect.apply(r7, r2, [r6]);
      r6 = r6.RuntimeKind;
      r8[1] = r6;
      r6 = r4[1];
      r6 = Reflect.apply(r7, r2, [r6]);
      r6 = r6.isWorkletFunction;
      r8[2] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r6[1] = r2;
      r12 = r8;
      r9 = H.begin(r12);
      r8 = r12;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
      }
      r11 = void 0;
      if (!(r1)) {
        r10 = r12;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r13 = r9;
        r3 = r13 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r6[0] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
        r13 = r9;
        r3 = r13 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r12;
          r1 = r3;
        }
      }
      r6[1] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r6 = make20284(r6);
      r9 = [];
      r9[0] = r11;
      r9[1] = r10;
      r6.__closure = r9;
      r0 = 2732803874567.0;
      r6.__workletHash = r0;
      r6.__initData = r8;
      r5.assertEasingIsWorklet = r6;
      r8 = [];
      r6 = {code: "(function defineAnimation_Pnpm_utilNativeTs3(starting,factory){let[RuntimeKind,IN_STYLE_UPDATER,_worklet_15942813363608_init_data,decorateAnimation]=this.__closure;if(globalThis.__RUNTIME_KIND===RuntimeKind.ReactNative&&IN_STYLE_UPDATER.current){return starting;}const create=function defineAnimation_Pnpm_utilNativeTs3([_worklet_15942813363608_init_data,factory,decorateAnimation]){const pnpm_utilNativeTs2=function(){const animation=factory();decorateAnimation(animation);return animation;};pnpm_utilNativeTs2.__closure=[factory,decorateAnimation];pnpm_utilNativeTs2.__workletHash=15942813363608;pnpm_utilNativeTs2.__initData=_worklet_15942813363608_init_data;return pnpm_utilNativeTs2;}([_worklet_15942813363608_init_data,factory,decorateAnimation]);if(globalThis.__RUNTIME_KIND!==RuntimeKind.ReactNative){return create();}create.__isAnimationDefinition=true;return create;})"};
      r8[0] = r6;
      r6 = r4[1];
      r6 = Reflect.apply(r7, r2, [r6]);
      r6 = r6.RuntimeKind;
      r8[1] = r6;
      r6 = r4[0];
      r6 = Reflect.apply(r7, r2, [r6]);
      r6 = r6.IN_STYLE_UPDATER;
      r8[2] = r6;
      r6 = {code: "(function pnpm_utilNativeTs2(){let[factory,decorateAnimation]=this.__closure;const animation=factory();decorateAnimation(animation);return animation;})"};
      r8[3] = r6;
      r6 = r4[0];
      r6 = Reflect.apply(r7, r2, [r6]);
      r6 = r6.decorateAnimation;
      r8[4] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r6[1] = r2;
      r6[2] = r2;
      r6[3] = r2;
      r14 = r8;
      r9 = H.begin(r14);
      r8 = r14;
      step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
      r8 = r9;
      r1 = r8 === r2;
      r8 = void 0;
      if (!(r1)) {
        r8 = r10;
      }
      r13 = void 0;
      if (!(r1)) {
        r10 = r14;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r10;
          r1 = r3;
        }
      }
      r6[0] = r13;
      r12 = void 0;
      if (!(r1)) {
        r10 = r14;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r11 = r9;
        r3 = r11 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r10;
          r1 = r3;
        }
      }
      r6[1] = r12;
      r11 = void 0;
      if (!(r1)) {
        r10 = r14;
        step = H.next(r9); if (step) { r10 = step.value; } else { r9 = r10 = void 0; };
        r15 = r9;
        r3 = r15 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r10;
          r1 = r3;
        }
      }
      r6[2] = r11;
      r10 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r14 = step.value; } else { r9 = r14 = void 0; };
        r15 = r9;
        r3 = r15 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r14;
          r1 = r3;
        }
      }
      r6[3] = r10;
      if (!(r1)) {
        H.close(r9, false);
      }
      r6 = make20285(r6);
      r9 = [];
      r9[0] = r13;
      r9[1] = r12;
      r9[2] = r11;
      r9[3] = r10;
      r6.__closure = r9;
      r0 = 2151857483599.0;
      r6.__workletHash = r0;
      r6.__initData = r8;
      r5.defineAnimation = r6;
      r6 = [];
      r8 = {code: "(function cancelAnimation_Pnpm_utilNativeTs5(sharedValue){let[RuntimeKind,scheduleOnUI,_worklet_4137898194185_init_data]=this.__closure;if(globalThis.__RUNTIME_KIND!==RuntimeKind.ReactNative){sharedValue.value=sharedValue.value;}else{scheduleOnUI(function cancelAnimation_Pnpm_utilNativeTs5([_worklet_4137898194185_init_data,sharedValue]){const pnpm_utilNativeTs4=function(){sharedValue.value=sharedValue.value;};pnpm_utilNativeTs4.__closure=[sharedValue];pnpm_utilNativeTs4.__workletHash=4137898194185;pnpm_utilNativeTs4.__initData=_worklet_4137898194185_init_data;return pnpm_utilNativeTs4;}([_worklet_4137898194185_init_data,sharedValue]));}})"};
      r6[0] = r8;
      r8 = r4[1];
      r8 = Reflect.apply(r7, r2, [r8]);
      r8 = r8.RuntimeKind;
      r6[1] = r8;
      r4 = r4[1];
      r4 = Reflect.apply(r7, r2, [r4]);
      r4 = r4.scheduleOnUI;
      r6[2] = r4;
      r4 = {code: "(function pnpm_utilNativeTs4(){let[sharedValue]=this.__closure;sharedValue.value=sharedValue.value;})"};
      r6[3] = r4;
      r4 = H.scope(env);
      r4[0] = r2;
      r4[1] = r2;
      r4[2] = r2;
      r11 = r6;
      r7 = H.begin(r11);
      r6 = r11;
      step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
      r6 = r7;
      r1 = r6 === r2;
      r6 = void 0;
      if (!(r1)) {
        r6 = r8;
      }
      r10 = void 0;
      if (!(r1)) {
        r8 = r11;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r9 = r7;
        r3 = r9 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r8;
          r1 = r3;
        }
      }
      r4[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        r8 = r11;
        step = H.next(r7); if (step) { r8 = step.value; } else { r7 = r8 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r8;
          r1 = r3;
        }
      }
      r4[1] = r9;
      r8 = void 0;
      if (!(r1)) {
        step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
        r12 = r7;
        r3 = r12 === r2;
        r8 = void 0;
        r1 = r3;
        if (!(r3)) {
          r8 = r11;
          r1 = r3;
        }
      }
      r4[2] = r8;
      if (!(r1)) {
        H.close(r7, false);
      }
      r4 = make20286(r4);
      r7 = [];
      r7[0] = r10;
      r7[1] = r9;
      r7[2] = r8;
      r4.__closure = r7;
      r0 = 10967891359473.0;
      r4.__workletHash = r0;
      r4.__initData = r6;
      r5.cancelAnimation = r4;
      return r2;
    }, env);
  }

  // F6123 · get
  function make6123(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.getReduceMotionForAnimation;
    }, env);
  }

  // F6124 · get
  function make6124(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.getReduceMotionFromConfig;
    }, env);
  }

  // F6125 · get
  function make6125(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.initialUpdaterRun;
    }, env);
  }

  // F6126 · get
  function make6126(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.isValidLayoutAnimationProp;
    }, env);
  }

  // F6127 · get
  function make6127(env) {
    return H.capture(function get() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.recognizePrefixSuffix;
    }, env);
  }

  // F20284 · assertEasingIsWorklet
  function make20284(env) {
    return H.capture(function assertEasingIsWorklet(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r2 = globalThis;
      r4 = H.globalValue("globalThis");
      r5 = r4.__RUNTIME_KIND;
      r4 = r3[0];
      r4 = r4.ReactNative;
      if (!(!(r5 === r4))) {
        r4 = arg1;
        r0 = null;
        r1 = r4 == r0;
        r0 = void 0;
        r5 = void 0;
        if (!(r1)) {
          r5 = r4.factory;
        }
        if (!(r5)) {
          r3 = r3[1];
          r3 = Reflect.apply(r3, r0, [r4]);
          if (!(r3)) {
            r4 = H.globalValue("Error");
            r3 = void 0;
            r7 = "[Reanimated] The easing function is not a worklet. Please make sure you import `Easing` from react-native-reanimated.";
            r8 = r3;
            r2 = Reflect.construct(r4, [r7]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
          }
          return r0;
        }
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F20285 · defineAnimation
  function make20285(env) {
    return H.capture(function defineAnimation(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r8 = globalThis;
            r4 = H.globalValue("globalThis");
            r6 = r4.__RUNTIME_KIND;
            r7 = r5[0];
            r4 = r7.ReactNative;
            if (!(r6 === r4)) { block = 46; continue; }
            r4 = r5[1];
            r4 = r4.current;
            if (r4) { block = 274; continue; }
          case 46:
            r6 = arg2;
            r9 = r5[2];
            r4 = [];
            r4[0] = r9;
            r4[1] = r6;
            r5 = r5[3];
            r4[2] = r5;
            r11 = r4;
            r10 = H.begin(r11);
            r4 = r11;
            step = H.next(r10); if (step) { r4 = step.value; } else { r10 = r4 = void 0; };
            r5 = r10;
            r2 = void 0;
            r1 = r5 === r2;
            r9 = void 0;
            if (r1) { block = 103; continue; }
            r9 = r4;
          case 103:
            r4 = void 0;
            if (r1) { block = 136; continue; }
            r5 = r11;
            step = H.next(r10); if (step) { r5 = step.value; } else { r10 = r5 = void 0; };
            r6 = r10;
            r3 = r6 === r2;
            r4 = void 0;
            r1 = r3;
            if (r3) { block = 136; continue; }
            r4 = r5;
            r1 = r3;
          case 136:
            r6 = H.scope(null);
            r6[0] = r4;
            r5 = void 0;
            if (r1) { block = 176; continue; }
            step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
            r12 = r10;
            r3 = r12 === r2;
            r5 = void 0;
            r1 = r3;
            if (r3) { block = 176; continue; }
            r5 = r11;
            r1 = r3;
          case 176:
            r6[1] = r5;
            if (r1) { block = 186; continue; }
            H.close(r10, false);
          case 186:
            r6 = make36035(r6);
            r10 = [];
            r10[0] = r4;
            r10[1] = r5;
            r6.__closure = r10;
            r0 = 15942813363608.0;
            r6.__workletHash = r0;
            r6.__initData = r9;
            r8 = H.globalValue("globalThis");
            r8 = r8.__RUNTIME_KIND;
            r7 = r7.ReactNative;
            if (!(r8 === r7)) { block = 263; continue; }
            r1 = true;
            r6.__isAnimationDefinition = r1;
            return r6;
          case 263:
            r4 = Reflect.apply(r4, r2, []);
            r5 = Reflect.apply(r5, r2, [r4]);
            return r4;
          case 274:
            r4 = arg1;
            return r4;
        }
      }
    }, env);
  }

  // F20286 · cancelAnimation
  function make20286(env) {
    return H.capture(function cancelAnimation(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      r4 = env;
      r5 = arg1;
      r6 = globalThis;
      r6 = H.globalValue("globalThis");
      r7 = r6.__RUNTIME_KIND;
      r6 = r4[0];
      r6 = r6.ReactNative;
      if (!(!(r7 === r6))) {
        r6 = r4[1];
        r4 = r4[2];
        r7 = [];
        r7[0] = r4;
        r7[1] = r5;
        r4 = r7;
        r8 = H.begin(r4);
        r7 = r4;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r7 = r8;
        r2 = void 0;
        r1 = r7 === r2;
        r7 = void 0;
        if (!(r1)) {
          r7 = r9;
        }
        r9 = void 0;
        if (!(r1)) {
          step = H.next(r8); if (step) { r4 = step.value; } else { r8 = r4 = void 0; };
          r10 = r8;
          r3 = r10 === r2;
          r9 = void 0;
          r1 = r3;
          if (!(r3)) {
            r9 = r4;
            r1 = r3;
          }
        }
        r4 = H.scope(null);
        r4[0] = r9;
        if (!(r1)) {
          H.close(r8, false);
        }
        r4 = make36036(r4);
        r8 = [];
        r8[0] = r9;
        r4.__closure = r8;
        r0 = 4137898194185.0;
        r4.__workletHash = r0;
        r4.__initData = r7;
        r4 = Reflect.apply(r6, r2, [r4]);
      } else {
        r4 = r5.value;
        r5.value = r4;
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F36035 · pnpm_utilNativeTs2
  function make36035(env) {
    return H.capture(function pnpm_utilNativeTs2() {
      "use strict";
      const value = env[0];
      const value2 = value();
      const value3 = env[1];
      value3(value2);
      return value2;
    }, env);
  }

  // F36036 · pnpm_utilNativeTs4
  function make36036(env) {
    return H.capture(function pnpm_utilNativeTs4() {
      "use strict";
      const value = env[0];
      const get_value = value.value;
      value.value = get_value;
      return void 0;
    }, env);
  }

  return make625(void 0);
};
