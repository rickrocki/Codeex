// Metro 915 · setGestureState
module.exports = function(H) {
  // F916
  function make916(env) {
    return H.capture(function module915(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      r4 = H.scope(env);
      r5 = global;
      r4[0] = r5;
      r8 = metroRequire;
      r4[1] = r8;
      r5 = exports;
      r7 = dependencies;
      r4[2] = r7;
      r6 = globalThis;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r9 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r10, r11, [r5, r9, r6]);
      r2 = void 0;
      r5.setGestureState = r2;
      r9 = [];
      r6 = {code: "(function setGestureStateNative_Pnpm_setGestureStateNativeTs1(handlerTag,newState){let[RuntimeKind,logger]=this.__closure;if(globalThis.__RUNTIME_KIND===RuntimeKind.ReactNative){logger.warn('You can not use setGestureState in non-worklet function.');return;}global._setGestureState(handlerTag,newState);})"};
      r9[0] = r6;
      r6 = r7[0];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.RuntimeKind;
      r9[1] = r6;
      r6 = r7[1];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.logger;
      r9[2] = r6;
      r6 = H.scope(r4);
      r6[0] = r2;
      r6[1] = r2;
      r13 = r9;
      r10 = H.begin(r13);
      r9 = r13;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r12 = void 0;
      if (!(r1)) {
        r11 = r13;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r14 = r10;
        r3 = r14 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r6[0] = r12;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r13 = step.value; } else { r10 = r13 = void 0; };
        r14 = r10;
        r3 = r14 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r13;
          r1 = r3;
        }
      }
      r6[1] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r6 = make21005(r6);
      r10 = [];
      r10[0] = r12;
      r10[1] = r11;
      r6.__closure = r10;
      r0 = 10884479007598.0;
      r6.__workletHash = r0;
      r6.__initData = r9;
      r7 = r7[1];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.IS_JEST;
      if (!(r7)) {
        r5.setGestureState = r6;
      } else {
        r4 = make7425(r4);
        r5.setGestureState = r4;
      }
      return r2;
    }, env);
  }

  // F7425 · setGestureStateJest
  function make7425(env) {
    return H.capture(function setGestureStateJest() {
      "use strict";
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_logger = value4.logger;
      const get_warn = get_logger.warn;
      Reflect.apply(get_warn, get_logger, ["setGestureState() cannot be used with Jest."]);
      return void 0;
    }, env);
  }

  // F21005 · setGestureStateNative
  function make21005(env) {
    return H.capture(function setGestureStateNative(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = globalThis;
      r2 = H.globalValue("globalThis");
      r3 = r2.__RUNTIME_KIND;
      r2 = r1[0];
      r2 = r2.ReactNative;
      if (!(r3 === r2)) {
        r5 = arg1;
        r4 = arg2;
        r2 = env.p;
        r3 = r2[0];
        r2 = r3._setGestureState;
        r2 = Reflect.apply(r2, r3, [r5, r4]);
        r0 = void 0;
        return r0;
      }
      r3 = r1[1];
      r2 = r3.warn;
      r1 = "You can not use setGestureState in non-worklet function.";
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  return make916(void 0);
};
