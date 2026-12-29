// Metro 1609 · Reanimated
module.exports = function(H) {
  // F1610
  function make1610(env) {
    return H.capture(function module1609(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = metroRequire;
              r5 = exports;
              r1 = dependencies;
              r0 = void 0;
              r2 = void 0;
              r3 = void 0;
              r6 = globalThis;
              r9 = H.globalValue("Object");
              r8 = r9.defineProperty;
              r7 = "__esModule";
              r6 = {value: true};
              r6 = Reflect.apply(r8, r9, [r5, r7, r6]);
              r5.Reanimated = r0;
              r5.Worklets = r0;
              handler = 81;
              r6 = r1[0];
              r6 = Reflect.apply(r4, r0, [r6]);
              r3 = r6;
              r5.Worklets = r6;
              block = 91; continue;
            case 81:
              handler = -1;
              r6 = caught;
              r3 = void 0;
              r5.Worklets = r0;
            case 91:
              handler = 111;
              r6 = r1[1];
              r6 = Reflect.apply(r4, r0, [r6]);
              r2 = r6;
              r5.Reanimated = r6;
              block = 121; continue;
            case 111:
              handler = -1;
              r6 = caught;
              r2 = void 0;
              r5.Reanimated = r0;
            case 121:
              handler = -1;
              r5 = r3;
              if (r5 === r0) { block = 154; continue; }
              r5 = r1[2];
              r5 = Reflect.apply(r4, r0, [r5]);
              r5 = r5.installUIRuntimeBindings;
              r3 = r3.getUIRuntimeHolder;
              r3 = Reflect.apply(r5, r0, [r3]);
            case 154:
              handler = -1;
              r3 = r2;
              if (r3 === r0) { block = 226; continue; }
              r3 = r2;
              r3 = r3.setGestureState;
              if (r3) { block = 226; continue; }
              r5 = {code: "(function pnpm_reanimatedWrapperTs1(){let[tagMessage]=this.__closure;console.warn(tagMessage('Please use newer version of react-native-reanimated in order to control state of the gestures.'));})"};
              r3 = [];
              r3[0] = r5;
              r1 = r1[3];
              r1 = Reflect.apply(r4, r0, [r1]);
              r1 = r1.tagMessage;
              r3[1] = r1;
              r1 = make11548(r0);
              r1 = Reflect.apply(r1, r0, [r3]);
              r2.setGestureState = r1;
            case 226:
              handler = -1;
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

  // F11548 · pnpm_reanimatedWrapperTs1Factory
  function make11548(env) {
    return H.capture(function pnpm_reanimatedWrapperTs1Factory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, step;
      r6 = arg1;
      r4 = H.begin(r6);
      r5 = r6;
      step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
      r5 = r4;
      r2 = void 0;
      r1 = r5 === r2;
      r5 = void 0;
      if (!(r1)) {
        r5 = r7;
      }
      r7 = void 0;
      if (!(r1)) {
        step = H.next(r4); if (step) { r6 = step.value; } else { r4 = r6 = void 0; };
        r8 = r4;
        r3 = r8 === r2;
        r7 = void 0;
        r1 = r3;
        if (!(r3)) {
          r7 = r6;
          r1 = r3;
        }
      }
      if (!(r1)) {
        H.close(r4, false);
      }
      r4 = make23168(r2);
      r6 = [];
      r6[0] = r7;
      r4.__closure = r6;
      r0 = 3441713308075.0;
      r4.__workletHash = r0;
      r4.__initData = r5;
      return r4;
    }, env);
  }

  // F23168 · pnpm_reanimatedWrapperTs1
  function make23168(env) {
    return H.capture(function pnpm_reanimatedWrapperTs1() {
      return void 0;
    }, env);
  }

  return make1610(void 0);
};
