// Metro 916 · setNativeProps
module.exports = function(H) {
  // F917
  function make917(env) {
    return H.capture(function module916(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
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
      r5.setNativeProps = r2;
      r9 = [];
      r6 = {code: "(function setNativePropsNative_Pnpm_setNativePropsNativeTs1(animatedRef,updates){let[RuntimeKind,logger,processColorsInProps,requestSettledPropsSync]=this.__closure;if(globalThis.__RUNTIME_KIND===RuntimeKind.ReactNative){logger.warn('setNativeProps() can only be used on the UI runtime.');return;}const shadowNodeWrapper=animatedRef.value;if(!shadowNodeWrapper){logger.warn('Tried to call setNativeProps() with an animated ref that is not attached to a view.');return;}processColorsInProps(updates);global._updateProps([{shadowNodeWrapper:shadowNodeWrapper,updates:updates,isAnimatedProps:false}]);requestSettledPropsSync();})"};
      r9[0] = r6;
      r6 = r7[0];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.RuntimeKind;
      r9[1] = r6;
      r6 = r7[1];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.logger;
      r9[2] = r6;
      r6 = r7[1];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.processColorsInProps;
      r9[3] = r6;
      r6 = r7[2];
      r6 = Reflect.apply(r8, r2, [r6]);
      r6 = r6.requestSettledPropsSync;
      r9[4] = r6;
      r6 = H.scope(r4);
      r6[0] = r2;
      r6[1] = r2;
      r6[2] = r2;
      r6[3] = r2;
      r15 = r9;
      r10 = H.begin(r15);
      r9 = r15;
      step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
      r9 = r10;
      r1 = r9 === r2;
      r9 = void 0;
      if (!(r1)) {
        r9 = r11;
      }
      r14 = void 0;
      if (!(r1)) {
        r11 = r15;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r11;
          r1 = r3;
        }
      }
      r6[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r11 = r15;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r12 = r10;
        r3 = r12 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r11;
          r1 = r3;
        }
      }
      r6[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        r11 = r15;
        step = H.next(r10); if (step) { r11 = step.value; } else { r10 = r11 = void 0; };
        r16 = r10;
        r3 = r16 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r6[2] = r12;
      r11 = void 0;
      if (!(r1)) {
        step = H.next(r10); if (step) { r15 = step.value; } else { r10 = r15 = void 0; };
        r16 = r10;
        r3 = r16 === r2;
        r11 = void 0;
        r1 = r3;
        if (!(r3)) {
          r11 = r15;
          r1 = r3;
        }
      }
      r6[3] = r11;
      if (!(r1)) {
        H.close(r10, false);
      }
      r6 = make21006(r6);
      r10 = [];
      r10[0] = r14;
      r10[1] = r13;
      r10[2] = r12;
      r10[3] = r11;
      r6.__closure = r10;
      r0 = 3885233743974.0;
      r6.__workletHash = r0;
      r6.__initData = r9;
      r7 = r7[1];
      r7 = Reflect.apply(r8, r2, [r7]);
      r7 = r7.IS_JEST;
      if (!(r7)) {
        r5.setNativeProps = r6;
      } else {
        r4 = make7426(r4);
        r5.setNativeProps = r4;
      }
      return r2;
    }, env);
  }

  // F7426 · setNativePropsJest
  function make7426(env) {
    return H.capture(function setNativePropsJest() {
      "use strict";
      const value = env[1];
      const value2 = env[2];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_logger = value4.logger;
      const get_warn = get_logger.warn;
      Reflect.apply(get_warn, get_logger, ["setNativeProps() is not supported with Jest."]);
      return void 0;
    }, env);
  }

  // F21006 · setNativePropsNative
  function make21006(env) {
    return H.capture(function setNativePropsNative(arg1, arg2) {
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
        r2 = arg1;
        r6 = r2.value;
        if (!(r6)) {
          r4 = r1[1];
          r3 = r4.warn;
          r2 = "Tried to call setNativeProps() with an animated ref that is not attached to a view.";
          r2 = Reflect.apply(r3, r4, [r2]);
          r0 = void 0;
          return r0;
        }
        r2 = arg2;
        r3 = r1[2];
        r0 = void 0;
        r3 = Reflect.apply(r3, r0, [r2]);
        r3 = env.p;
        r4 = r3[0];
        r3 = r4._updateProps;
        r5 = {shadowNodeWrapper: null, updates: null, isAnimatedProps: false};
        r5.shadowNodeWrapper = r6;
        r5.updates = r2;
        r2 = [];
        r2[0] = r5;
        r2 = Reflect.apply(r3, r4, [r2]);
        r2 = r1[3];
        r2 = Reflect.apply(r2, r0, []);
        return r0;
      }
      r3 = r1[1];
      r2 = r3.warn;
      r1 = "setNativeProps() can only be used on the UI runtime.";
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  return make917(void 0);
};
